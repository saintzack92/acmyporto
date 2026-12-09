"use client";

import React, { useState } from "react";
import {
  orchestratedRepositoriesList,
  pipelineStagesList,
} from "../data/portfolioData";
import {
  OrchestratedRepositoryInfo,
  PipelineArchitectureStage,
} from "../types/portfolioTypes";

export default function TestOpsArchitectureSection() {
  const [isWorkbenchDrawerExpanded, setIsWorkbenchDrawerExpanded] = useState<boolean>(false);
  const [selectedRepositoryName, setSelectedRepositoryName] = useState<string>("Enterprise Web Portal Automation");
  const [activePipelineStageNumber, setActivePipelineStageNumber] = useState<number>(1);
  const [simulatedDeviceFleetCount, setSimulatedDeviceFleetCount] = useState<number>(6);
  const [simulatedActiveParallelRunners, setSimulatedActiveParallelRunners] = useState<number>(3);

  function toggleWorkbenchDrawer() {
    if (isWorkbenchDrawerExpanded) {
      setIsWorkbenchDrawerExpanded(false);
    } else {
      setIsWorkbenchDrawerExpanded(true);
    }
  }

  function getRepositoryTabClass(isSelected: boolean): string {
    if (isSelected) {
      return "bg-[#161616] text-[#ededed] border-l-2 border-emerald-500 font-semibold";
    } else {
      return "text-[#888888] hover:text-[#ededed] hover:bg-[#121212] border-l-2 border-transparent";
    }
  }

  function getStageButtonClass(isActive: boolean): string {
    if (isActive) {
      return "border-emerald-500 text-emerald-400 bg-emerald-500/10";
    } else {
      return "border-[#222222] text-[#888888] hover:border-[#444444] hover:text-[#ededed] bg-[#0d0d0d]";
    }
  }

  let selectedRepositoryData: OrchestratedRepositoryInfo = orchestratedRepositoriesList[0];
  for (let repositoryIndex = 0; repositoryIndex < orchestratedRepositoriesList.length; repositoryIndex++) {
    const currentRepositoryItem = orchestratedRepositoriesList[repositoryIndex];
    if (currentRepositoryItem.repositoryName === selectedRepositoryName) {
      selectedRepositoryData = currentRepositoryItem;
      break;
    }
  }

  let selectedStageData: PipelineArchitectureStage = pipelineStagesList[0];
  for (let stageIndex = 0; stageIndex < pipelineStagesList.length; stageIndex++) {
    const currentStageItem = pipelineStagesList[stageIndex];
    if (currentStageItem.stageOrderNumber === activePipelineStageNumber) {
      selectedStageData = currentStageItem;
      break;
    }
  }

  // Calculate dynamic lane sizing without ternary operator
  let calculatedMobileLanesCount = 0;
  if (simulatedActiveParallelRunners > 0) {
    if (simulatedDeviceFleetCount > simulatedActiveParallelRunners) {
      calculatedMobileLanesCount = simulatedActiveParallelRunners;
    } else {
      calculatedMobileLanesCount = simulatedDeviceFleetCount;
    }
  }

  let calculatedWebOnlyLanesCount = 0;
  if (simulatedActiveParallelRunners > calculatedMobileLanesCount) {
    calculatedWebOnlyLanesCount = simulatedActiveParallelRunners - calculatedMobileLanesCount;
  }

  let drawerToggleText = "[ + EXPAND RUNTIME CAPACITY SIZER & 9-REPO LEDGER ]";
  if (isWorkbenchDrawerExpanded) {
    drawerToggleText = "[ - COLLAPSE RUNTIME CAPACITY SIZER & 9-REPO LEDGER ]";
  }

  let drawerContentElement = null;
  if (isWorkbenchDrawerExpanded) {
    drawerContentElement = (
      <div className="border-t border-[#222222] bg-[#0c0c0c] p-6 lg:p-8 space-y-8">
        {/* Dynamic Capacity Sizer Simulator */}
        <div className="border border-[#222222] bg-[#101010] p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-[#222222] gap-4">
            <div>
              <span className="font-mono text-xs text-emerald-500 font-semibold uppercase tracking-wider">
                Interactive Sizing Algorithm
              </span>
              <h4 className="text-base font-semibold text-[#ededed] tracking-tight">
                Capacity-aware lane concurrency sizer
              </h4>
            </div>
            <div className="flex items-center space-x-4 font-mono text-xs text-[#888888]">
              <span>RESOLVED MOBILE: <strong className="text-emerald-400 font-bold">{calculatedMobileLanesCount}</strong></span>
              <span>RESOLVED WEB: <strong className="text-[#ededed] font-bold">{calculatedWebOnlyLanesCount}</strong></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#888888]">AVAILABLE MOBILE WORKERS</span>
                <span className="text-emerald-400 font-bold">{simulatedDeviceFleetCount} Handsets</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                value={simulatedDeviceFleetCount}
                onChange={function (eventObject) {
                  setSimulatedDeviceFleetCount(parseInt(eventObject.target.value, 10));
                }}
                className="w-full accent-emerald-500 bg-[#222222] h-1.5 cursor-pointer"
              />
              <span className="text-[11px] font-mono text-[#666666] block mt-1">
                Capacity discovered inside the protected CI environment
              </span>
            </div>

            <div>
              <div className="flex justify-between text-xs font-mono mb-2">
                <span className="text-[#888888]">CI RUNNER AGENT SLOTS</span>
                <span className="text-[#ededed] font-bold">{simulatedActiveParallelRunners} Parallel Lanes</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                value={simulatedActiveParallelRunners}
                onChange={function (eventObject) {
                  setSimulatedActiveParallelRunners(parseInt(eventObject.target.value, 10));
                }}
                className="w-full accent-emerald-500 bg-[#222222] h-1.5 cursor-pointer"
              />
              <span className="text-[11px] font-mono text-[#666666] block mt-1">
                Azure DevOps / Jenkins worker VM thread allocation
              </span>
            </div>
          </div>
        </div>

        {/* 9-Repository Fleet Ledger */}
        <div className="border border-[#222222] bg-[#101010]">
          <div className="px-6 py-4 border-b border-[#222222] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-[#ededed]">
              ORCHESTRATED REPOSITORY FLEET LEDGER (9 CODESPACES)
            </span>
            <span className="font-mono text-xs text-[#888888]">
              PAGE OBJECT MODEL (POM) CERTIFIED
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 border-r border-[#222222] max-h-96 overflow-y-auto divide-y divide-[#1a1a1a]">
              {orchestratedRepositoriesList.map(function (repositoryItem) {
                const isSelected = repositoryItem.repositoryName === selectedRepositoryName;
                return (
                  <button
                    key={repositoryItem.repositoryName}
                    type="button"
                    onClick={function () {
                      setSelectedRepositoryName(repositoryItem.repositoryName);
                    }}
                    className={"w-full text-left px-4 py-3 font-mono text-xs transition-colors cursor-pointer " + getRepositoryTabClass(isSelected)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="truncate">{repositoryItem.repositoryName}</span>
                      <span className="text-[10px] uppercase text-[#666666] border border-[#262626] px-1">
                        {repositoryItem.repositoryType}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 p-6 space-y-4">
              <div>
                <span className="font-mono text-[11px] text-[#666666] uppercase">Repository Specification</span>
                <h4 className="text-lg font-semibold text-[#ededed] font-mono tracking-tight">
                  {selectedRepositoryData.repositoryName}
                </h4>
                <p className="text-xs text-[#888888] mt-1">{selectedRepositoryData.domainCoverage}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono border-y border-[#222222] py-3">
                <div>
                  <span className="text-[#666666] block">FRAMEWORK / RUNTIME</span>
                  <span className="text-[#ededed]">{selectedRepositoryData.frameworkStack}</span>
                </div>
                <div>
                  <span className="text-[#666666] block">EXECUTION HOST</span>
                  <span className="text-[#ededed]">{selectedRepositoryData.executionEnvironment}</span>
                </div>
              </div>

              <div>
                <span className="font-mono text-[11px] text-[#666666] uppercase block mb-2">
                  Page Object Model Architecture Responsibilities
                </span>
                <ul className="space-y-1.5 text-xs text-[#888888]">
                  {selectedRepositoryData.coreResponsibilities.map(function (responsibilityText, responsibilityIndex) {
                    return (
                      <li key={responsibilityIndex} className="flex items-start space-x-2">
                        <span className="text-emerald-500 font-mono">▸</span>
                        <span>{responsibilityText}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* 6-Phase Pipeline Stages */}
        <div className="border border-[#222222] bg-[#101010] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#222222] pb-3">
            <span className="font-mono text-xs font-semibold text-[#ededed]">
              PARALLEL PIPELINE LIFECYCLE PHASES
            </span>
            <span className="font-mono text-xs text-[#888888]">
              ACTIVE PHASE: {selectedStageData.stageOrderNumber} / 6
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {pipelineStagesList.map(function (stageItem) {
              const isActive = stageItem.stageOrderNumber === activePipelineStageNumber;
              return (
                <button
                  key={stageItem.stageOrderNumber}
                  type="button"
                  onClick={function () {
                    setActivePipelineStageNumber(stageItem.stageOrderNumber);
                  }}
                  className={"px-3 py-2 border text-left font-mono text-xs transition-colors cursor-pointer " + getStageButtonClass(isActive)}
                >
                  <div className="text-[10px] opacity-60">PHASE 0{stageItem.stageOrderNumber}</div>
                  <div className="truncate font-semibold">{stageItem.stageName}</div>
                </button>
              );
            })}
          </div>

          <div className="border border-[#1f1f1f] bg-[#0a0a0a] p-4 font-mono text-xs space-y-2">
            <div className="flex justify-between items-center text-[#666666] text-[11px]">
              <span>KEY SCRIPT: <strong className="text-[#ededed]">{selectedStageData.keyScriptOrTool}</strong></span>
              <span>PLATFORM: <strong className="text-emerald-400">{selectedStageData.associatedPlatform}</strong></span>
            </div>
            <p className="text-[#ededed] leading-relaxed">{selectedStageData.stageSummary}</p>
            <p className="text-[#888888] text-[11px] leading-relaxed pt-2 border-t border-[#1a1a1a]">
              {selectedStageData.stageExecutionDetail}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section id="orchestration-section" className="border-b border-[#222222] bg-[#0a0a0a] py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#222222] pb-6">
          <div>
            <div className="flex items-center space-x-2 font-mono text-xs text-emerald-500 font-semibold mb-2">
              <span className="inline-block h-1.5 w-1.5 bg-emerald-500" />
              <span>SYSTEM SPECIFICATION & ARCHITECTURAL BLUEPRINTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#ededed]">
              Production Systems Architecture
            </h2>
            <p className="text-sm text-[#888888] mt-1 max-w-2xl">
              Meticulously engineered automation backbones, high-concurrency inventory locks, and proprietary synthetic payload compilers.
            </p>
          </div>
          <div className="font-mono text-xs text-[#666666] text-right">
            <span>INDEX: ARCH-01 // PRODUCTION GRADE</span>
          </div>
        </div>

        {/* PROJECT ENTRY ROW: SYS-01 */}
        <div className="border border-[#222222] bg-[#0d0d0d] transition-colors duration-150 hover:border-[#444444]">
          {/* 1. Header Bar (Monospace) */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between border-b border-[#222222] bg-[#121212] px-6 py-3.5 gap-3 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-2 py-0.5 border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 font-bold tracking-wider">
                SYS-01
              </span>
              <span className="text-[#ededed] font-semibold tracking-tight">
                DISTRIBUTED TESTOPS & MULTI-REPO CI/CD FLEET
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[#888888]">
              <span>SCALE: <strong className="text-[#ededed]">9 REPOSITORIES // 12 DYNAMIC LANES // 200K+ USERS</strong></span>
              <span className="inline-flex items-center space-x-1.5 px-2 py-0.5 border border-[#333333] bg-[#161616] text-[#aaaaaa]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>AZURE DEVOPS + JENKINS</span>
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
                  Monolithic Test Queue Starvation & Appium Hardware Locking
                </h3>
                <p className="text-xs text-[#888888] leading-relaxed">
                  Executing regression suites sequentially across 9 independent micro-repositories (1 central web portal and 8 Android mobile applications) created severe Jenkins build queue starvation, physical Appium device contention, and a 4.5+ hour CI feedback cycle that delayed critical releases.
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
                      68%
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      Cycle Delta (4.5h ➔ 85m)
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      100%
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      POM Domain Isolation
                    </div>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3">
                    <div className="text-2xl lg:text-3xl font-mono font-bold text-[#ededed] tabular-nums">
                      0
                    </div>
                    <div className="text-[10px] font-mono text-[#888888] mt-1 uppercase leading-tight">
                      State Collision Leaks
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Drawer Trigger */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={toggleWorkbenchDrawer}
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
                  SYSTEM SCHEMATIC FLOW // CONCURRENT LANE ORCHESTRATOR
                </span>

                {/* Code-Rendered HTML/CSS Schematic Diagram */}
                <div className="border border-[#222222] bg-[#0f0f0f] p-4 sm:p-5 font-mono text-xs">
                  {/* Top Stage */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">TRIGGER</span>
                      <span className="font-bold">Git Commit / Webhook</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-emerald-500/50 bg-emerald-500/10 text-emerald-400 text-center">
                      <span className="text-[10px] text-emerald-600 block">ORCHESTRATOR</span>
                      <span className="font-bold">Capacity Scheduler</span>
                    </div>

                    <div className="hidden sm:flex items-center text-[#555555]">
                      <span>───►</span>
                    </div>

                    <div className="w-full sm:w-auto px-3 py-2 border border-[#333333] bg-[#161616] text-[#ededed] text-center">
                      <span className="text-[10px] text-[#666666] block">TELEMETRY</span>
                      <span className="font-bold">Worker Capacity Monitor</span>
                    </div>
                  </div>

                  {/* Downward Connector */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  {/* Parallel Execution Farm Nodes */}
                  <div className="border border-dashed border-[#2a2a2a] p-3 bg-[#111111] space-y-2">
                    <div className="text-[10px] text-[#666666] uppercase flex justify-between">
                      <span>PARALLEL CONCURRENT LANES (DYNAMIC ALLOCATION)</span>
                      <span className="text-emerald-500">ISOLATED .lanes/laneX</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">LANE 01 [WEB]</span>
                        <span className="truncate block font-semibold">Enterprise Web Portal</span>
                        <span className="text-[9px] text-[#888888]">Selenium / Playwright WS</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">LANES 02..05 [MOBILE]</span>
                        <span className="truncate block font-semibold">Appium Android Farm</span>
                        <span className="text-[9px] text-[#888888]">Real Handset Execution</span>
                      </div>
                      <div className="p-2 border border-[#222222] bg-[#141414] text-[#ededed]">
                        <span className="text-[#666666] block text-[9px]">LANES 06..12 [CLUSTER]</span>
                        <span className="truncate block font-semibold">Headless Web Cluster</span>
                        <span className="text-[9px] text-[#888888]">Cross-Browser Regression</span>
                      </div>
                    </div>
                  </div>

                  {/* Telemetry Output */}
                  <div className="flex justify-center my-3 text-[#555555]">
                    <div className="h-4 border-l border-dashed border-[#444444]" />
                  </div>

                  <div className="flex items-center justify-between border border-[#333333] bg-[#161616] px-4 py-2 text-[#888888]">
                    <span>POST-EXECUTION TELEMETRY:</span>
                    <span className="text-emerald-400 font-bold">Test reports · quality dashboards · clean worker state</span>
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
                      DECISION 01 // DYNAMIC CAPACITY SIZING
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Lanes discover available worker capacity before initialization; excess work automatically falls back to another compatible execution lane.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 02 // STRICT POM ENCAPSULATION
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Zero locators leak into test scenarios. More than 20 business workflows are structured into modular Page Objects across web and mobile automation.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 03 // SYMLINK DEPENDENCY CACHING
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Shared immutable dependencies are resolved once on the worker and reused across isolated lane workspaces, reducing duplicate package downloads.
                    </p>
                  </div>
                  <div className="border border-[#222222] bg-[#101010] p-3 space-y-1">
                    <span className="font-mono text-[10px] text-emerald-400 font-bold block">
                      DECISION 04 // ADB INPUT SANITIZATION
                    </span>
                    <p className="text-[#888888] text-[11px] leading-relaxed">
                      Automated cleanup after execution ensures each pipeline wave starts with a predictable worker and device state.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Expandable Workbench Drawer */}
          {drawerContentElement}
        </div>
      </div>
    </section>
  );
}
