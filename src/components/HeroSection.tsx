"use client";

import React from "react";
import { candidateProfileData } from "../data/portfolioData";

interface HeroSectionProps {
  onNavigateSection: (targetSectionIdentifier: string) => void;
}

export default function HeroSection(props: HeroSectionProps) {
  return (
    <section className="border-b border-[#222222] bg-[#0a0a0a]">
      {/* Top Ledger Header */}
      <div className="border-b border-[#222222] py-2 px-4 sm:px-6 lg:px-8 font-mono text-[11px] text-[#888888] flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center space-x-2">
          <span>SPECIFICATION ID: AC-QA-ARCH</span>
          <span className="text-[#333333]">/</span>
          <span>{candidateProfileData.systemRevision}</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>ORIGIN: {candidateProfileData.geographicLocation.toUpperCase()}</span>
          <span className="text-[#333333]">/</span>
          <span>ENTERPRISE GRADE</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-4xl">
          {/* Identity */}
          <div className="font-mono text-xs text-[#888888] uppercase tracking-wider mb-2">
            ENGINEERING DOSSIER // TECHNICAL ARCHITECTURE
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#ededed] font-sans">
            {candidateProfileData.fullName}
          </h1>

          <p className="mt-2 text-base sm:text-lg font-mono text-[#888888]">
            {candidateProfileData.professionalTitle}
          </p>

          <p className="mt-5 text-sm sm:text-base text-[#888888] leading-relaxed max-w-3xl font-sans">
            {candidateProfileData.professionalBioSummary}
          </p>

          {/* Jump Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={function () {
                props.onNavigateSection("orchestration-section");
              }}
              className="px-3 py-1.5 border border-[#ededed] text-[#0a0a0a] bg-[#ededed] hover:bg-[#ffffff] transition-colors cursor-pointer"
            >
              INSPECT 9-REPO PIPELINE →
            </button>
            <button
              type="button"
              onClick={function () {
                props.onNavigateSection("tooling-section");
              }}
              className="px-3 py-1.5 border border-[#333333] text-[#ededed] bg-[#121212] hover:border-[#666666] transition-colors cursor-pointer"
            >
              STGEN TOOLING SPEC
            </button>
            <button
              type="button"
              onClick={function () {
                props.onNavigateSection("fullstack-section");
              }}
              className="px-3 py-1.5 border border-[#333333] text-[#ededed] bg-[#121212] hover:border-[#666666] transition-colors cursor-pointer"
            >
              DARUTTAKWIEN FULL-STACK
            </button>
          </div>
        </div>

        {/* Exposed Swiss Hairline Grid: System Specification Summary Table */}
        <div className="mt-10 border border-[#222222] bg-[#121212] font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#222222]">
            <div className="p-4">
              <div className="text-[10px] text-[#888888] uppercase tracking-wider">01 // DOMAIN SPECIALIZATION</div>
              <div className="mt-1 text-sm font-semibold text-[#ededed]">TestOps &amp; Infrastructure</div>
              <div className="mt-0.5 text-[11px] text-[#888888]">CI/CD, Farms, Telemetry</div>
            </div>

            <div className="p-4">
              <div className="text-[10px] text-[#888888] uppercase tracking-wider">02 // ACTIVE ORCHESTRATION</div>
              <div className="mt-1 text-sm font-semibold text-[#ededed]">9 Codebase Fleet</div>
              <div className="mt-0.5 text-[11px] text-[#888888]">8 Mobile APKs + 1 Web Node</div>
            </div>

            <div className="p-4">
              <div className="text-[10px] text-[#888888] uppercase tracking-wider">03 // ARCHITECTURAL PATTERN</div>
              <div className="mt-1 text-sm font-semibold text-[#ededed]">Page Object Model (POM)</div>
              <div className="mt-0.5 text-[11px] text-[#888888]">20+ Business Domain Classes</div>
            </div>

            <div className="p-4">
              <div className="text-[10px] text-[#888888] uppercase tracking-wider">04 // REACH ENDPOINT</div>
              <div className="mt-1 text-sm font-semibold text-[#ededed]">
                <a href={"mailto:" + candidateProfileData.publicContactEmail} className="hover:underline">
                  {candidateProfileData.publicContactEmail}
                </a>
              </div>
              <div className="mt-0.5 text-[11px] text-[#888888]">Base: {candidateProfileData.geographicLocation}</div>
            </div>
          </div>
        </div>

        {/* Clean ASCII Pipeline Topology Artifact */}
        <div className="mt-6 border border-[#222222] bg-[#0a0a0a] p-4 font-mono text-[11px] overflow-x-auto text-[#888888]">
          <div className="text-[#ededed] font-semibold mb-2">SYSTEM TOPOLOGY // END-TO-END AUTOMATION FLOW</div>
          <div className="whitespace-pre text-[#888888]">
            [TFS / GIT TRIGGER] ──► [CAPACITY DISCOVERY] ──► [PARALLEL TEST LANES]
                                              │                         │
                                              ▼                         ▼
                               [BROWSER + MOBILE WORKERS]       [HYBRID EXECUTION]
                                                                        │
                                                                        ▼
                                              [REPORTING + QUALITY TELEMETRY]
          </div>
        </div>
      </div>
    </section>
  );
}
