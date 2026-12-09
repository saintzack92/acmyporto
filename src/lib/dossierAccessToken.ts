import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const DOSSIER_COOKIE_NAME = "ac_dossier_session";

const CHALLENGE_TTL_MS = 5 * 60 * 1000;
const SESSION_TTL_SECONDS = 2 * 60 * 60;

interface DossierSecretCache {
  __dossierHmacSecret?: string;
}

export interface SignedDossierSession {
  visitToken: string;
  signedCookieValue: string;
  maxAgeSeconds: number;
}

function getDossierSigningSecret(): string {
  const configuredSecret = process.env.DOSSIER_ACCESS_SECRET;
  if (typeof configuredSecret === "string" && configuredSecret.length >= 16) {
    return configuredSecret;
  }

  const globalCache = globalThis as typeof globalThis & DossierSecretCache;
  if (typeof globalCache.__dossierHmacSecret !== "string") {
    globalCache.__dossierHmacSecret = randomBytes(32).toString("hex");
  }
  return globalCache.__dossierHmacSecret;
}

function signPayload(payloadText: string): string {
  return createHmac("sha256", getDossierSigningSecret()).update(payloadText).digest("hex");
}

function timingSafeHexMatch(leftValue: string, rightValue: string): boolean {
  const leftBuffer = Buffer.from(leftValue, "utf8");
  const rightBuffer = Buffer.from(rightValue, "utf8");
  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }
  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function createSignedVisitChallenge(): string {
  const challengeNonce = randomBytes(16).toString("hex");
  const expiresAtTimestamp = Date.now() + CHALLENGE_TTL_MS;
  const payloadText = challengeNonce + "." + String(expiresAtTimestamp);
  const signatureHex = signPayload(payloadText);
  return payloadText + "." + signatureHex;
}

export function verifySignedVisitChallenge(challengeValue: string): boolean {
  const parts = challengeValue.split(".");
  if (parts.length !== 3) {
    return false;
  }

  const challengeNonce = parts[0];
  const expiresAtText = parts[1];
  const providedSignature = parts[2];

  if (challengeNonce.length === 0 || expiresAtText.length === 0 || providedSignature.length === 0) {
    return false;
  }

  const expiresAtTimestamp = Number(expiresAtText);
  if (Number.isFinite(expiresAtTimestamp) === false || Date.now() > expiresAtTimestamp) {
    return false;
  }

  const expectedSignature = signPayload(challengeNonce + "." + expiresAtText);
  return timingSafeHexMatch(providedSignature, expectedSignature);
}

export function createSignedDossierSession(): SignedDossierSession {
  const visitToken = randomBytes(12).toString("hex");
  const expiresAtTimestamp = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payloadText = visitToken + "." + String(expiresAtTimestamp);
  const signatureHex = signPayload(payloadText);

  return {
    visitToken: visitToken,
    signedCookieValue: payloadText + "." + signatureHex,
    maxAgeSeconds: SESSION_TTL_SECONDS,
  };
}

export function verifySignedDossierSession(
  cookieValue: string | undefined,
  queryToken: string | undefined,
): boolean {
  if (typeof cookieValue !== "string" || typeof queryToken !== "string") {
    return false;
  }

  const parts = cookieValue.split(".");
  if (parts.length !== 3) {
    return false;
  }

  const storedVisitToken = parts[0];
  const expiresAtText = parts[1];
  const providedSignature = parts[2];

  if (storedVisitToken.length === 0 || expiresAtText.length === 0 || providedSignature.length === 0) {
    return false;
  }

  const expiresAtTimestamp = Number(expiresAtText);
  if (Number.isFinite(expiresAtTimestamp) === false || Date.now() > expiresAtTimestamp) {
    return false;
  }

  const expectedSignature = signPayload(storedVisitToken + "." + expiresAtText);
  if (timingSafeHexMatch(providedSignature, expectedSignature) === false) {
    return false;
  }

  return timingSafeHexMatch(storedVisitToken, queryToken);
}
