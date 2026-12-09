import React, { Suspense } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import PortfolioDossierClient from "../components/PortfolioDossierClient";
import {
  DOSSIER_COOKIE_NAME,
  createSignedDossierSession,
  createSignedVisitChallenge,
  verifySignedDossierSession,
  verifySignedVisitChallenge,
} from "../lib/dossierAccessToken";

interface RootPageProps {
  searchParams: Promise<{ token?: string | string[] }>;
}

async function unlockDossierAction(formData: FormData) {
  "use server";

  const rawChallengeValue = formData.get("challenge");
  if (typeof rawChallengeValue !== "string") {
    redirect("/");
  }

  const isValidChallenge = verifySignedVisitChallenge(rawChallengeValue);
  if (isValidChallenge === false) {
    redirect("/");
  }

  const issuedSession = createSignedDossierSession();
  const requestHeaders = await headers();
  const forwardedProto = requestHeaders.get("x-forwarded-proto");
  let isHttpsRequest = false;
  if (forwardedProto === "https") {
    isHttpsRequest = true;
  }

  const cookieStore = await cookies();
  cookieStore.set(DOSSIER_COOKIE_NAME, issuedSession.signedCookieValue, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: issuedSession.maxAgeSeconds,
    secure: isHttpsRequest,
  });

  redirect("/?token=" + issuedSession.visitToken);
}

function GateLoadingFallback() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex items-center justify-center px-4 font-mono text-xs">
      <div className="border border-[#222222] bg-[#121212] px-6 py-4 text-[#888888]">
        INITIALIZING ACCESS GATE...
      </div>
    </main>
  );
}

async function DossierAccessResolver(props: RootPageProps) {
  await connection();

  const cookieStore = await cookies();
  const resolvedSearchParams = await props.searchParams;
  const rawQueryToken = resolvedSearchParams.token;

  let queryToken: string | undefined;
  if (typeof rawQueryToken === "string") {
    queryToken = rawQueryToken;
  }

  const sessionCookieEntry = cookieStore.get(DOSSIER_COOKIE_NAME);
  let sessionCookieValue: string | undefined;
  if (sessionCookieEntry !== undefined) {
    sessionCookieValue = sessionCookieEntry.value;
  }

  const isAccessAuthorized = verifySignedDossierSession(sessionCookieValue, queryToken);
  if (isAccessAuthorized) {
    return <PortfolioDossierClient />;
  }

  const challengeToken = createSignedVisitChallenge();

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex items-center justify-center px-4">
      <div className="w-full max-w-lg border border-[#222222] bg-[#0d0d0d]">
        <div className="border-b border-[#222222] bg-[#121212] px-6 py-3 flex items-center justify-between font-mono text-[11px] text-[#888888]">
          <span>ACCESS CONTROL // DOSSIER GATE</span>
          <span className="inline-flex items-center space-x-1.5 text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span>NOINDEX ACTIVE</span>
          </span>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#666666]">
              PRIVATE ENGINEERING PORTFOLIO
            </div>
            <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#ededed]">
              Session Verification Required
            </h1>
            <p className="text-xs sm:text-sm text-[#888888] leading-relaxed">
              This portfolio uses ephemeral per-visit tokens to prevent automated search indexing and scraping. Click below to generate a fresh session token and view the full dossier.
            </p>
          </div>

          <form action={unlockDossierAction}>
            <input type="hidden" name="challenge" value={challengeToken} />
            <button
              type="submit"
              className="w-full border border-[#ededed] bg-[#ededed] px-4 py-3 font-mono text-xs font-semibold text-[#0a0a0a] hover:bg-[#ffffff] transition-colors cursor-pointer"
            >
              [ GENERATE SESSION TOKEN &amp; ENTER → ]
            </button>
          </form>

          <div className="border-t border-[#222222] pt-4 font-mono text-[10px] text-[#666666] flex items-center justify-between">
            <span>HTTPONLY HMAC-SHA256</span>
            <span>PER-VISIT EPHEMERAL TOKEN</span>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function HomePage(props: RootPageProps) {
  return (
    <Suspense fallback={<GateLoadingFallback />}>
      <DossierAccessResolver searchParams={props.searchParams} />
    </Suspense>
  );
}
