"use client";

import React, { useState } from "react";
import { fullStackFeaturesList } from "../data/portfolioData";
import { FullStackArchitectureFeature } from "../types/portfolioTypes";

export default function FullStackShowcaseSection() {
  const [isFeatureWorkbenchExpanded, setIsFeatureWorkbenchExpanded] = useState<boolean>(false);
  const [selectedFeatureIndex, setSelectedFeatureIndex] = useState<number>(0);

  function toggleFeatureWorkbench() {
    if (isFeatureWorkbenchExpanded) {
      setIsFeatureWorkbenchExpanded(false);
    } else {
      setIsFeatureWorkbenchExpanded(true);
    }
  }

  function getFeatureButtonClass(isActive: boolean): string {
    if (isActive) {
      return "bg-[#161616] text-[#ededed] border-l-2 border-emerald-500 font-semibold";
    } else {
      return "text-[#888888] hover:text-[#ededed] hover:bg-[#121212] border-l-2 border-transparent";
    }
  }

  const activeFeature: FullStackArchitectureFeature = fullStackFeaturesList[selectedFeatureIndex];

  let drawerToggleText = "[ + EXPAND FULL-STACK TRANSACTION PATTERNS ]";
  if (isFeatureWorkbenchExpanded) {
    drawerToggleText = "[ - COLLAPSE FULL-STACK TRANSACTION PATTERNS ]";
  }

  let drawerContentElement = null;
  if (isFeatureWorkbenchExpanded) {
    drawerContentElement = (
      <div className="border-t border-[#222222] bg-[#0c0c0c] p-6 lg:p-8 space-y-6">
        <div className="border border-[#222222] bg-[#101010]">
          <div className="px-6 py-4 border-b border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#ededed]">
              HIGH-CONCURRENCY ARCHITECTURAL FEATURE PATTERNS
            </span>
            <span className="font-mono text-xs text-[#888888]">
              FEATURE: 0{selectedFeatureIndex + 1} / 0{fullStackFeaturesList.length}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 border-r border-[#222222] divide-y divide-[#1a1a1a]">
              {fullStackFeaturesList.map(function (featureItem, featureIndex) {
                const isActive = featureIndex === selectedFeatureIndex;
                return (
                  <button
                    key={featureIndex}
                    type="button"
                    onClick={function () {
                      setSelectedFeatureIndex(featureIndex);
                    }}
                    className={"w-full text-left px-4 py-3.5 font-mono text-xs transition-colors cursor-pointer " + getFeatureButtonClass(isActive)}
                  >
                    <div className="text-[10px] text-[#666666]">PATTERN 0{featureIndex + 1}</div>
                    <div className="font-semibold truncate">{featureItem.featureTitle}</div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 space-y-4">
              <div>
                <span className="font-mono text-[11px] text-[#666666] uppercase">Architectural Pattern</span>
                <h4 className="text-lg font-semibold text-[#ededed] font-mono tracking-tight">
                  {activeFeature.featureTitle}
                </h4>
                <p className="text-xs text-emerald-400 font-mono mt-1">{activeFeature.architecturalPattern}</p>
              </div>

              <div className="space-y-3 font-mono text-xs border-t border-[#222222] pt-4">
                <div>
                  <span className="text-[#666666] block uppercase text-[10px]">Technical Implementation Mechanism</span>
                  <p className="text-[#ededed] mt-1 leading-relaxed">{activeFeature.technicalImplementation}</p>
                </div>

                <div className="p-3 border border-[#222222] bg-[#0c0c0c]">
                  <span className="text-emerald-500 block uppercase text-[10px] font-bold">Reliability & Audit Benefit</span>
                  <p className="text-[#aaaaaa] mt-1 text-[11px] leading-relaxed">{activeFeature.reliabilityBenefit}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="fullstack-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* PROJECT ENTRY ROW: SYS-03 */}
        <div className="border border-[#222222] bg-[#0d0d0d] transition-colors duration-150 hover:border-[#444444]">
          {/* 1. Header Bar (Monospace) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-[#222222] bg-[#121212] px-6 py-3.5 gap-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-bold tracking-wider">
                SYS-03
              </span>
              <span className="text-[#ededed] font-semibold tracking-tight">
                DARUTTAKWIEN // HIGH-CONCURRENCY ERP & REAL-TIME POS
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[#888888]">
              <span>SCALE: <strong className="text-[#ededed]">3 BRANCH LOCATIONS // 20,000+ SKUs // 100% COLLISION-FREE</strong></span>
              <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 border border-[#333333] bg-[#161616] text-[#aaaaaa]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>NESTJS 11 + NEXT.JS 14</span>
              </span>
            </div>
          </div>

          {/* 2. Problem vs. Architecture Split (2-Column) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#222222]">
            {/* Left Column: Bottleneck & Quantified Production Impact */}
            <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 font-mono text-xs text-[#888888]">
                  <span className="text-emerald-500 font-bold">[ BOTTLENECK ANALYSIS ]</span>
                </div>
                <h3 className="text-lg font-semibold text-[#ededed] tracking-tight">
                  Simultaneous Peak Canteen Checkout Collisions & Keystroke Input Drops
                </h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Enterprise transaction processing under peak concurrent load created race conditions, duplicate mutations, and missed scanner input when operators changed focus during checkout.
                </p>
              </div>

              {/* Quantified Production Impact Callouts */}
              <div className="border-t border-[#222222] pt-6 space-y-4">
                <span className="font-mono text-[11px] text-[#666666] uppercase tracking-wider block">
                  Quantified Production Impact
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-emerald-400 tabular-nums">
                      0
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Double-Spend Anomalies
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      15ms
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Scanner Buffer Latency
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      100%
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Immutable Audit Trace
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Drawer Trigger */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleFeatureWorkbench}
                  className="w-full py-2.5 px-4 border border-[#333333] hover:border-[#666666] bg-[#141414] hover:bg-[#1a1a1a] text-xs font-mono text-[#ededed] transition-colors cursor-pointer text-center"
                >
                  {drawerToggleText}
                </button>
              </div>
            </div>

            {/* Right Column: Code-Rendered Schematic Diagram & Architectural Decisions */}
            <div className="lg:col-span-7 p-6 lg:p-8 space-y-6 bg-[#0a0a0a]">
              <div>
                <span className="font-mono text-xs text-[#888888] block mb-3 uppercase tracking-wider">
                  SYSTEM SCHEMATIC FLOW // POS HARDWARE TO PESSIMISTIC LOCK PIPELINE
                </span>

                {/* Code-Rendered HTML/CSS Schematic Diagram */}
                <div className="border border-[#222222] bg-[#0f0f0f] p-4 sm:p-5 font-mono text-xs">
                  {/* Top Stage */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">HARDWARE</span>
                      <span className="font-bold">USB/BT Barcode Gun</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-center">
                      <span className="text-[10px] text-emerald-600 block">BUFFER HOOK</span>
                      <span className="font-bold">window.keydown &lt;30ms</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">FRONTEND</span>
                      <span className="font-bold">Next.js 14 Checkout</span>
                    </div>
                  </div>

                  {/* Downward Connector */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  {/* Backend Atomic Locking */}
                  <div className="border border-dashed border-[#2a2a2a] p-3 bg-[#111111] space-y-2">
                    <div className="text-[10px] text-[#666666] uppercase flex justify-between">
                      <span>NESTJS 11 BACKEND ATOMIC ENGINE</span>
                      <span className="text-emerald-500">QUERYRUNNER TRANSACTION</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-emerald-400 block text-[9px] font-bold">ROW LOCKING</span>
                        <span className="font-bold">pessimistic_write Mode</span>
                        <span className="text-[9px] text-[#888888] block">SELECT ... FOR UPDATE on shared transaction record</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">FRAUD MITIGATION</span>
                        <span className="font-bold">High-Contrast Verification View</span>
                        <span className="text-[9px] text-[#888888] block">Visual card-sharing prevention</span>
                      </div>
                    </div>
                  </div>

                  {/* Output Consumer */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  <div className="flex items-center justify-between border border-[#333333] bg-[#161616] px-4 py-2 text-[#888888]">
                    <span>IMMUTABLE AUDIT TRAIL:</span>
                    <span className="text-emerald-400 font-bold">Append-Only Ledger + Reconciliation</span>
                  </div>
                </div>
              </div>

              {/* Architectural Decisions List */}
              <div>
                <span className="font-mono text-xs text-[#888888] block mb-3 uppercase tracking-wider">
                  ARCHITECTURAL DECISIONS & PATTERNS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 01 // PESSIMISTIC WRITE LOCKING
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      All balance deductions execute inside NestJS 11 QueryRunner transactions with pessimistic_write mode, physically locking the record at the MySQL engine level to guarantee 0% double-spend.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 02 // HARDWARE SCANNER BUFFER HOOK
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Custom React hook intercepts raw HID keystrokes under a 30ms inter-character threshold on global window, guaranteeing 100% barcode capture regardless of UI input focus.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 03 // HIGH-CONTRAST VERIFICATION
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Scans instantly project a clear verification summary onto the operator display, reducing mistaken identity and unauthorized workflow completion.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 04 // APPEND-ONLY AUDIT LEDGER
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Every balance mutation writes immutable delta records to an append-only ledger with reconciliation checks providing complete audit traceability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Feature Specification Drawer */}
          {drawerContentElement}
        </div>
      </div>
    </section>
  );
}
