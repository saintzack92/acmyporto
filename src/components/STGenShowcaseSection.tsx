"use client";

import React, { useState } from "react";
import { proprietaryToolingModulesList } from "../data/portfolioData";
import { ProprietaryToolingModule } from "../types/portfolioTypes";

export default function STGenShowcaseSection() {
  const [isModuleWorkbenchExpanded, setIsModuleWorkbenchExpanded] = useState<boolean>(false);
  const [selectedModuleCode, setSelectedModuleCode] = useState<string>("ORDER");

  function toggleModuleWorkbench() {
    if (isModuleWorkbenchExpanded) {
      setIsModuleWorkbenchExpanded(false);
    } else {
      setIsModuleWorkbenchExpanded(true);
    }
  }

  function getModuleTabClass(isSelected: boolean): string {
    if (isSelected) {
      return "bg-[#161616] text-[#ededed] border-l-2 border-emerald-500 font-semibold";
    } else {
      return "text-[#888888] hover:text-[#ededed] hover:bg-[#121212] border-l-2 border-transparent";
    }
  }

  let activeToolingModule: ProprietaryToolingModule = proprietaryToolingModulesList[0];
  for (let index = 0; index < proprietaryToolingModulesList.length; index++) {
    const currentItem = proprietaryToolingModulesList[index];
    if (currentItem.moduleCode === selectedModuleCode) {
      activeToolingModule = currentItem;
      break;
    }
  }

  let drawerToggleText = "[ + EXPAND 6-MODULE SPECIFICATION WORKBENCH ]";
  if (isModuleWorkbenchExpanded) {
    drawerToggleText = "[ - COLLAPSE 6-MODULE SPECIFICATION WORKBENCH ]";
  }

  let drawerContentElement = null;
  if (isModuleWorkbenchExpanded) {
    drawerContentElement = (
      <div className="border-t border-[#222222] bg-[#0c0c0c] p-6 lg:p-8 space-y-6">
        <div className="border border-[#222222] bg-[#101010]">
          <div className="px-6 py-4 border-b border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#ededed]">
              SYNTHETIC TEST PAYLOAD MODULE SPECIFICATIONS
            </span>
            <span className="font-mono text-xs text-[#888888]">
              ACTIVE MODULE: {activeToolingModule.moduleCode}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 border-r border-[#222222] divide-y divide-[#1a1a1a]">
              {proprietaryToolingModulesList.map(function (moduleItem) {
                const isSelected = moduleItem.moduleCode === selectedModuleCode;
                return (
                  <button
                    key={moduleItem.moduleCode}
                    type="button"
                    onClick={function () {
                      setSelectedModuleCode(moduleItem.moduleCode);
                    }}
                    className={"w-full text-left px-4 py-3.5 font-mono text-xs transition-colors cursor-pointer " + getModuleTabClass(isSelected)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold">{moduleItem.moduleCode}</span>
                      <span className="text-[10px] text-[#666666]">{moduleItem.businessDomain}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 space-y-4">
              <div>
                <span className="font-mono text-[11px] text-[#666666] uppercase">Module Nomenclature</span>
                <h4 className="text-lg font-semibold text-[#ededed] font-mono tracking-tight">
                  {activeToolingModule.moduleName}
                </h4>
                <p className="text-xs text-emerald-400 font-mono mt-1">Domain: {activeToolingModule.businessDomain}</p>
              </div>

              <div>
                <span className="font-mono text-[11px] text-[#666666] uppercase block mb-2">
                  Engine Generation Capabilities
                </span>
                <ul className="space-y-2 text-xs text-[#888888]">
                  {activeToolingModule.technicalCapabilities.map(function (capabilityText, capabilityIndex) {
                    return (
                      <li key={capabilityIndex} className="flex items-start space-x-2">
                        <span className="text-emerald-500 font-mono">▸</span>
                        <span>{capabilityText}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="tooling-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* PROJECT ENTRY ROW: SYS-02 */}
        <div className="border border-[#222222] bg-[#0d0d0d] transition-colors duration-150 hover:border-[#444444]">
          {/* 1. Header Bar (Monospace) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-[#222222] bg-[#121212] px-6 py-3.5 gap-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-bold tracking-wider">
                SYS-02
              </span>
              <span className="text-[#ededed] font-semibold tracking-tight">
                STGEN // SYNTHETIC TEST-DATA GENERATION ENGINE
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[#888888]">
              <span>SCALE: <strong className="text-[#ededed]">6 ENTERPRISE WORKFLOW MODULES // STABLE // &lt;5s LATENCY</strong></span>
              <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 border border-[#333333] bg-[#161616] text-[#aaaaaa]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>PYTHON + TKINTER CORE</span>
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
                  Manual Relational ERP Seeding & Expired Auth Token Halts
                </h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Manual enterprise test-data preparation and expired-session failures slowed regression feedback. The generator reduced setup time with deterministic synthetic workflows and isolated test sessions.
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
                      95%
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Data Setup Delta (25m ➔ 5s)
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      06
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Modules Synthesized
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      100%
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Valid Session Hydration
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Drawer Trigger */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleModuleWorkbench}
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
                  SYSTEM SCHEMATIC FLOW // STGEN SYNTHESIS PIPELINE
                </span>

                {/* Code-Rendered HTML/CSS Schematic Diagram */}
                <div className="border border-[#222222] bg-[#0f0f0f] p-4 sm:p-5 font-mono text-xs">
                  {/* Top Stage */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">INPUT</span>
                      <span className="font-bold">Desktop GUI / CLI</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-center">
                      <span className="text-[10px] text-emerald-600 block">CORE RUNTIME</span>
                      <span className="font-bold">Tkinter / Python Engine</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">VALIDATION</span>
                      <span className="font-bold">Precompiled Schemas</span>
                    </div>
                  </div>

                  {/* Downward Connector */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  {/* Multi-Module Dispatcher */}
                  <div className="border border-dashed border-[#2a2a2a] p-3 bg-[#111111] space-y-2">
                    <div className="text-[10px] text-[#666666] uppercase flex justify-between">
                      <span>RELATIONAL DISPATCH MATRIX</span>
                      <span className="text-emerald-500">DETERMINISTIC ENTITY GRAPH</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">VEHICLE SALES</span>
                        <span className="font-bold">Order Module</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">SERVICE ORDERS</span>
                        <span className="font-bold">Workshop Module</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">PART REQUESTS</span>
                        <span className="font-bold">Parts Module</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">AUTH HYDRATION</span>
                        <span className="font-bold text-emerald-400">Session Module</span>
                      </div>
                    </div>
                  </div>

                  {/* Output Consumer */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  <div className="flex items-center justify-between border border-[#333333] bg-[#161616] px-4 py-2 text-[#888888]">
                    <span>TARGET INGESTION:</span>
                    <span className="text-emerald-400 font-bold">Test Fixtures · API Payloads · Automation Data</span>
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
                      DECISION 01 // OFFLINE SCHEMA COMPILATION
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Embeds database schema constraints and relational rules inside the compiled executable, enabling sub-second document creation without backend connectivity.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 02 // RELATIONAL DEPENDENCY BINDING
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Maintains strict relational dependencies between synthetic entities, workflow records, and validation scenarios without using real customer or financial data.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 03 // ISOLATED SESSION SETUP
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Initializes isolated test sessions through protected environment configuration without publishing sensitive configuration.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 04 // SCRIPTUPDATER AUTO-DISTRIBUTION
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Includes controlled update distribution so automation workstations stay aligned without exposing repository or infrastructure details.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Module Specification Drawer */}
          {drawerContentElement}
        </div>
      </div>
    </section>
  );
}
