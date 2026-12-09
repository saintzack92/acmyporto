"use client";

import React from "react";
import { workExperienceRecordsList } from "../data/portfolioData";
import { WorkExperienceRecord } from "../types/portfolioTypes";

export default function ExperienceTimelineSection() {
  return (
    <section id="experience-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#222222] pb-4 mb-8">
          <div className="font-mono text-xs text-[#888888] uppercase tracking-wider">
            SECTION 05 // PROFESSIONAL RECORD
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#ededed] mt-1 font-sans">
            Enterprise Experience &amp; Engineering History
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#888888] max-w-3xl font-sans">
            7+ years architecting test infrastructure, release readiness gates, and performance automation across Astra International and Garudafood Group.
          </p>
        </div>

        <div className="border border-[#222222] bg-[#0a0a0a] divide-y divide-[#222222]">
          {workExperienceRecordsList.map(function (experienceRecord: WorkExperienceRecord, index: number) {
            return (
              <div key={index} className="p-6 bg-[#121212]/40 hover:bg-[#121212] transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#222222] pb-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#ededed] font-sans">
                      {experienceRecord.companyName}
                    </h3>
                    <div className="font-mono text-xs text-[#888888] mt-0.5">
                      {experienceRecord.jobTitle}
                    </div>
                  </div>

                  <div className="font-mono text-xs text-[#888888]">
                    {experienceRecord.employmentPeriod}
                  </div>
                </div>

                <p className="mt-3 text-xs text-[#888888] font-sans leading-relaxed">
                  {experienceRecord.operationalSummary}
                </p>

                <div className="mt-4">
                  <div className="font-mono text-[10px] uppercase text-[#888888] tracking-wider mb-2">VERIFIED MILESTONES:</div>
                  <ul className="space-y-1.5 text-xs text-[#888888] font-sans">
                    {experienceRecord.keyResponsibilitiesAndAchievements.map(function (achieveText: string, achieveIdx: number) {
                      return (
                        <li key={achieveIdx} className="flex items-start space-x-2">
                          <span className="font-mono text-[#ededed]">→</span>
                          <span>{achieveText}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-[#222222] flex flex-wrap gap-1.5 font-mono text-[11px] text-[#888888]">
                  {experienceRecord.appliedTechnologyStack.map(function (techName: string, techIdx: number) {
                    return (
                      <span key={techIdx} className="px-1.5 py-0.5 border border-[#222222] bg-[#0a0a0a]">
                        {techName}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Education & Certification Ledger */}
        <div className="mt-8 border border-[#222222] bg-[#0a0a0a] divide-y sm:divide-y-0 sm:divide-x divide-[#222222] grid grid-cols-1 sm:grid-cols-2 font-mono text-xs">
          <div className="p-4 bg-[#121212]/30">
            <div className="text-[10px] text-[#888888] uppercase">CERTIFICATION</div>
            <div className="font-semibold text-[#ededed] mt-1 font-sans text-sm">Full-Stack JavaScript Web Developer (Certified)</div>
            <div className="text-[#888888] mt-0.5">Salt Academy • Portfolio Project: daruttakwien.com</div>
          </div>

          <div className="p-4 bg-[#121212]/30">
            <div className="text-[10px] text-[#888888] uppercase">UNDERGRADUATE DEGREE</div>
            <div className="font-semibold text-[#ededed] mt-1 font-sans text-sm">Bachelor&apos;s Degree</div>
            <div className="text-[#888888] mt-0.5">Jakarta Islamic State University (2012 – 2017)</div>
          </div>
        </div>
      </div>
    </section>
  );
}
