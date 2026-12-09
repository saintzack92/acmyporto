"use client";

import React, { useState } from "react";
import { candidateProfileData } from "../data/portfolioData";

export type ThemeMode = "dark" | "light" | "sunset";

interface NavbarProps {
  activeSectionIdentifier: string;
  onNavigateSection: (targetSectionIdentifier: string) => void;
  themeMode: ThemeMode;
  onThemeChange: (nextThemeMode: ThemeMode) => void;
}

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: "dark", label: "DARK" },
  { value: "light", label: "LIGHT" },
  { value: "sunset", label: "SUNSET" },
];

export default function Navbar(props: NavbarProps) {
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);

  function handleNavigationClick(targetSectionIdentifier: string) {
    props.onNavigateSection(targetSectionIdentifier);
    setIsMobileNavigationOpen(false);
  }

  function toggleMobileMenu() {
    if (isMobileNavigationOpen) {
      setIsMobileNavigationOpen(false);
    } else {
      setIsMobileNavigationOpen(true);
    }
  }

  function getNavigationButtonClass(targetSectionIdentifier: string): string {
    if (props.activeSectionIdentifier === targetSectionIdentifier) {
      return "border-b border-emerald-500 text-[#ededed]";
    }
    return "text-[#888888] hover:text-[#ededed]";
  }

  function getMobileNavigationButtonClass(targetSectionIdentifier: string): string {
    if (props.activeSectionIdentifier === targetSectionIdentifier) {
      return "border-l-2 border-emerald-500 bg-[#121212] text-[#ededed]";
    }
    return "border-l-2 border-transparent text-[#888888] hover:text-[#ededed]";
  }

  function getThemeButtonClass(themeOption: ThemeMode): string {
    if (props.themeMode === themeOption) {
      return "border-emerald-500 bg-emerald-500/10 text-emerald-400";
    }
    return "border-[#333333] text-[#888888] hover:border-[#666666] hover:text-[#ededed]";
  }

  let mobileDrawerElement = null;
  if (isMobileNavigationOpen) {
    mobileDrawerElement = (
      <div className="md:hidden border-b border-[#222222] bg-[#0a0a0a] px-4 py-3 font-mono text-xs">
        <div className="flex flex-col space-y-2">
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("metrics-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("metrics-section")}
            aria-current={props.activeSectionIdentifier === "metrics-section" ? "location" : undefined}
          >
            [01] // BENCHMARKS
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("orchestration-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("orchestration-section")}
            aria-current={props.activeSectionIdentifier === "orchestration-section" ? "location" : undefined}
          >
            [02] // 9-REPO CI/CD
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("tooling-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("tooling-section")}
            aria-current={props.activeSectionIdentifier === "tooling-section" ? "location" : undefined}
          >
            [03] // STGEN TOOLING
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("fullstack-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("fullstack-section")}
            aria-current={props.activeSectionIdentifier === "fullstack-section" ? "location" : undefined}
          >
            [04] // FULL-STACK SPEC
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("experience-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("experience-section")}
            aria-current={props.activeSectionIdentifier === "experience-section" ? "location" : undefined}
          >
            [05] // EXPERIENCE
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("skills-section");
            }}
            className={"text-left py-1 px-2 transition-colors " + getMobileNavigationButtonClass("skills-section")}
            aria-current={props.activeSectionIdentifier === "skills-section" ? "location" : undefined}
          >
            [06] // SYSTEM SPECS
          </button>
          <div className="border-t border-[#222222] pt-3">
            <div className="mb-2 text-[10px] uppercase tracking-wider text-[#666666]">COLOR MODE</div>
            <div className="flex flex-wrap gap-2">
              {themeOptions.map(function (themeOption) {
                return (
                  <button
                    key={themeOption.value}
                    type="button"
                    onClick={function () {
                      props.onThemeChange(themeOption.value);
                    }}
                    className={"border px-2 py-1 text-[10px] transition-colors " + getThemeButtonClass(themeOption.value)}
                    aria-pressed={props.themeMode === themeOption.value}
                  >
                    {themeOption.label}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="border-t border-[#222222] pt-2">
            <a
              href={"mailto:" + candidateProfileData.publicContactEmail}
              className="text-[#ededed] hover:underline"
            >
              EMAIL: {candidateProfileData.publicContactEmail}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#222222] bg-[#0a0a0a]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-12">
        <div className="flex items-center space-x-3 font-mono text-xs">
          <span className="font-semibold text-[#ededed] tracking-tight">CHANIAGO</span>
          <span className="text-[#333333]">/</span>
          <span className="text-[#888888]">TESTOPS-ARCH</span>
          <span className="hidden sm:inline-flex items-center space-x-1.5 px-1.5 py-0.5 border border-emerald-500/40 text-[10px] text-emerald-500 bg-emerald-500/10">
            <span className="h-1 w-1 rounded-full bg-emerald-500" />
            <span>PIPELINE PASSING</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center space-x-6 text-xs font-mono">
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("metrics-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("metrics-section")}
            aria-current={props.activeSectionIdentifier === "metrics-section" ? "location" : undefined}
          >
            [01] METRICS
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("orchestration-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("orchestration-section")}
            aria-current={props.activeSectionIdentifier === "orchestration-section" ? "location" : undefined}
          >
            [02] 9-REPO CI/CD
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("tooling-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("tooling-section")}
            aria-current={props.activeSectionIdentifier === "tooling-section" ? "location" : undefined}
          >
            [03] STGEN
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("fullstack-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("fullstack-section")}
            aria-current={props.activeSectionIdentifier === "fullstack-section" ? "location" : undefined}
          >
            [04] FULL-STACK
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("experience-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("experience-section")}
            aria-current={props.activeSectionIdentifier === "experience-section" ? "location" : undefined}
          >
            [05] EXPERIENCE
          </button>
          <button
            type="button"
            onClick={function () {
              handleNavigationClick("skills-section");
            }}
            className={"transition-colors cursor-pointer " + getNavigationButtonClass("skills-section")}
            aria-current={props.activeSectionIdentifier === "skills-section" ? "location" : undefined}
          >
            [06] SPECS
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-2 font-mono">
          <div className="flex items-center gap-1" aria-label="Color mode">
            {themeOptions.map(function (themeOption) {
              return (
                <button
                  key={themeOption.value}
                  type="button"
                  onClick={function () {
                    props.onThemeChange(themeOption.value);
                  }}
                  className={"border px-1.5 py-1 text-[9px] transition-colors " + getThemeButtonClass(themeOption.value)}
                  aria-pressed={props.themeMode === themeOption.value}
                  title={themeOption.label + " color mode"}
                >
                  {themeOption.label}
                </button>
              );
            })}
          </div>
          <a
            href={"mailto:" + candidateProfileData.publicContactEmail}
            className="px-2.5 py-1 text-xs border border-[#333333] text-[#ededed] hover:border-[#ededed] hover:bg-[#121212] transition-colors"
          >
            [ EMAIL ]
          </a>
        </div>

        <div className="hidden md:flex lg:hidden items-center gap-2 font-mono">
          <div className="flex items-center gap-1" aria-label="Color mode">
            {themeOptions.map(function (themeOption) {
              return (
                <button
                  key={themeOption.value}
                  type="button"
                  onClick={function () {
                    props.onThemeChange(themeOption.value);
                  }}
                  className={"border px-1.5 py-1 text-[9px] transition-colors " + getThemeButtonClass(themeOption.value)}
                  aria-pressed={props.themeMode === themeOption.value}
                  title={themeOption.label + " color mode"}
                >
                  {themeOption.label}
                </button>
              );
            })}
          </div>
          <a
            href={"mailto:" + candidateProfileData.publicContactEmail}
            className="px-2.5 py-1 text-xs border border-[#333333] text-[#ededed] hover:border-[#ededed] hover:bg-[#121212] transition-colors"
          >
            [ EMAIL ]
          </a>
        </div>

        <div className="md:hidden flex items-center">
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="p-1 border border-[#333333] text-[#888888] hover:text-[#ededed]"
            aria-label="Toggle menu"
            aria-expanded={isMobileNavigationOpen}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
      {mobileDrawerElement}
    </header>
  );
}
