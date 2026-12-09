"use client";

import React, { useState } from "react";
import { skillDomainCategoriesList } from "../data/portfolioData";
import { SkillDomainCategory, SkillItemDetail } from "../types/portfolioTypes";

export default function SkillsMatrixSection() {
  const [selectedDomainIdentifier, setSelectedDomainIdentifier] = useState<string>("cicd-testops");

  function getDomainButtonClass(isSelected: boolean): string {
    if (isSelected) {
      return "bg-[#161616] text-[#ededed] border-l-2 border-emerald-500 font-semibold";
    } else {
      return "text-[#888888] hover:text-[#ededed] hover:bg-[#121212] border-l-2 border-transparent";
    }
  }

  let activeCategory: SkillDomainCategory = skillDomainCategoriesList[0];
  for (let index = 0; index < skillDomainCategoriesList.length; index++) {
    const currentItem = skillDomainCategoriesList[index];
    if (currentItem.domainIdentifier === selectedDomainIdentifier) {
      activeCategory = currentItem;
      break;
    }
  }

  return (
    <section id="skills-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-[#222222] pb-4 mb-8">
          <div className="font-mono text-xs text-[#888888] uppercase tracking-wider">
            SECTION 06 // SYSTEM SPECIFICATION TABLE
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#ededed] mt-1 font-sans">
            Technical Stack &amp; Infrastructure Matrix
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#888888] max-w-3xl font-sans">
            Rigorous technical specifications categorized by architecture layer, verified against live enterprise workloads.
          </p>
        </div>

        {/* Layer Selector */}
        <div className="border border-[#222222] bg-[#0a0a0a]">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#222222] font-mono text-xs">
            {skillDomainCategoriesList.map(function (domainCategory: SkillDomainCategory) {
              const isSelected = domainCategory.domainIdentifier === selectedDomainIdentifier;
              const buttonClass = getDomainButtonClass(isSelected);

              return (
                <button
                  key={domainCategory.domainIdentifier}
                  type="button"
                  onClick={function () {
                    setSelectedDomainIdentifier(domainCategory.domainIdentifier);
                  }}
                  className={"text-left p-3 transition-colors cursor-pointer " + buttonClass}
                >
                  <div className="text-[10px] text-[#888888]">SPEC LAYER</div>
                  <div className="text-xs font-sans text-[#ededed] mt-0.5">{domainCategory.domainTitle}</div>
                </button>
              );
            })}
          </div>

          {/* System Specification Table */}
          <div className="border-t border-[#222222] p-6">
            <div className="font-mono text-xs text-[#888888] mb-4">
              LAYER: <span className="text-[#ededed] font-semibold">{activeCategory.domainTitle}</span>{" // "}{activeCategory.domainDescription}
            </div>

            <div className="overflow-x-auto border border-[#222222]">
              <table className="w-full text-left font-mono text-xs">
                <thead className="bg-[#121212] border-b border-[#222222] text-[#888888]">
                  <tr>
                    <th className="py-2.5 px-4 font-medium uppercase text-[10px]">TECHNOLOGY / STACK</th>
                    <th className="py-2.5 px-4 font-medium uppercase text-[10px]">ROLE TIER</th>
                    <th className="py-2.5 px-4 font-medium uppercase text-[10px]">PRODUCTION ARCHITECTURE USE CASE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#222222] bg-[#0a0a0a]">
                  {activeCategory.skillsList.map(function (skillItem: SkillItemDetail, skillIdx: number) {
                    return (
                      <tr key={skillIdx} className="hover:bg-[#121212] transition-colors">
                        <td className="py-3 px-4 font-semibold text-[#ededed] whitespace-nowrap">
                          {skillItem.skillName}
                        </td>
                        <td className="py-3 px-4 text-[#888888] whitespace-nowrap">
                          <span className="border border-[#222222] bg-[#121212] px-1.5 py-0.5 text-[10px] text-[#ededed]">
                            {skillItem.competencyLevel}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs font-sans text-[#888888]">
                          {skillItem.practicalUseCases}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
