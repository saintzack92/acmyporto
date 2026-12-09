"use client";

import React from "react";
import { corePerformanceMetricsList } from "../data/portfolioData";
import { TestAutomationMetric } from "../types/portfolioTypes";

export default function MetricsSection() {
  return (
    <section id="metrics-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#222222] pb-4 mb-8">
          <div>
            <div className="font-mono text-xs text-[#888888] uppercase tracking-wider">
              SECTION 01 // PRODUCTION BENCHMARKS
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#ededed] mt-1 font-sans">
              System Scale &amp; Performance Verification
            </h2>
          </div>
          <div className="font-mono text-xs text-[#888888]">
            Source: Selected professional experience
          </div>
        </div>

        {/* Exposed Hairline Grid */}
        <div className="border border-[#222222] bg-[#0a0a0a]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#222222]">
            {corePerformanceMetricsList.map(function (metricItem: TestAutomationMetric, index: number) {
              let bottomBorderClass = "";
              if (index < 3) {
                bottomBorderClass = "lg:border-b lg:border-[#222222]";
              }

              return (
                <div
                  key={metricItem.metricIdentifier}
                  className={"p-6 bg-[#121212]/50 hover:bg-[#121212] transition-colors " + bottomBorderClass}
                >
                  <div className="flex items-center justify-between font-mono text-xs text-[#888888]">
                    <span>[{metricItem.metricCode}]</span>
                    <span className="uppercase text-[10px] tracking-wider">{metricItem.metricLabel}</span>
                  </div>

                  <div className="mt-3 text-3xl sm:text-4xl font-mono font-medium tracking-tight tabular-nums text-[#ededed]">
                    {metricItem.metricValue}
                  </div>

                  <p className="mt-3 text-xs text-[#888888] leading-relaxed font-sans">
                    {metricItem.metricDescription}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
