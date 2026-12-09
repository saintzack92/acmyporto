"use client";

import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import type { ThemeMode } from "./Navbar";
import HeroSection from "./HeroSection";
import MetricsSection from "./MetricsSection";
import TestOpsArchitectureSection from "./TestOpsArchitectureSection";
import STGenShowcaseSection from "./STGenShowcaseSection";
import FullStackShowcaseSection from "./FullStackShowcaseSection";
import ExperienceTimelineSection from "./ExperienceTimelineSection";
import SkillsMatrixSection from "./SkillsMatrixSection";
import Footer from "./Footer";

const navigableSectionIdentifiers = [
  "metrics-section",
  "orchestration-section",
  "tooling-section",
  "fullstack-section",
  "experience-section",
  "skills-section",
];

const sectionLabels: Record<string, string> = {
  "metrics-section": "BENCHMARKS",
  "orchestration-section": "9-REPO CI/CD",
  "tooling-section": "STGEN TOOLING",
  "fullstack-section": "FULL-STACK SPEC",
  "experience-section": "EXPERIENCE",
  "skills-section": "SYSTEM SPECS",
};

function isThemeMode(value: string | null): value is ThemeMode {
  return value === "dark" || value === "light" || value === "sunset";
}

function applyThemeToDocument(themeMode: ThemeMode) {
  document.documentElement.dataset.theme = themeMode;
  if (themeMode === "light") {
    document.documentElement.style.colorScheme = "light";
  } else {
    document.documentElement.style.colorScheme = "dark";
  }
}

export default function PortfolioDossierClient() {
  const [activeSectionIdentifier, setActiveSectionIdentifier] = useState<string>("metrics-section");
  const [navigationFeedbackText, setNavigationFeedbackText] = useState<string | null>(null);
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");

  useEffect(function setPortfolioDocumentTitle() {
    document.title = "Abdullah Chaniago | Senior QA Automation Architect";
  }, []);

  useEffect(function observeVisibleSection() {
    const observedSections: HTMLElement[] = [];
    for (let index = 0; index < navigableSectionIdentifiers.length; index++) {
      const sectionElement = document.getElementById(navigableSectionIdentifiers[index]);
      if (sectionElement !== null) {
        observedSections.push(sectionElement);
      }
    }

    const sectionObserver = new IntersectionObserver(
      function (entries) {
        let mostVisibleEntry: IntersectionObserverEntry | null = null;
        for (let index = 0; index < entries.length; index++) {
          const currentEntry = entries[index];
          if (currentEntry.isIntersecting === false) {
            continue;
          }
          if (mostVisibleEntry === null || currentEntry.intersectionRatio > mostVisibleEntry.intersectionRatio) {
            mostVisibleEntry = currentEntry;
          }
        }

        if (mostVisibleEntry !== null) {
          setActiveSectionIdentifier(mostVisibleEntry.target.id);
        }
      },
      {
        rootMargin: "-72px 0px -52% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    for (let index = 0; index < observedSections.length; index++) {
      sectionObserver.observe(observedSections[index]);
    }

    return function () {
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(function restoreSavedTheme() {
    let savedThemeMode: string | null = null;
    try {
      savedThemeMode = window.localStorage.getItem("portfolio-theme");
    } catch {
      savedThemeMode = null;
    }

    let restoreThemeTimer: number | null = null;
    if (isThemeMode(savedThemeMode)) {
      applyThemeToDocument(savedThemeMode);
      restoreThemeTimer = window.setTimeout(function () {
        setThemeMode(savedThemeMode);
      }, 0);
    } else {
      applyThemeToDocument("dark");
    }

    return function () {
      if (restoreThemeTimer !== null) {
        window.clearTimeout(restoreThemeTimer);
      }
    };
  }, []);

  function handleThemeChange(nextThemeMode: ThemeMode) {
    setThemeMode(nextThemeMode);
    applyThemeToDocument(nextThemeMode);
    try {
      window.localStorage.setItem("portfolio-theme", nextThemeMode);
    } catch {
      // Continue without persistence when browser storage is unavailable.
    }
  }

  function handleNavigateSection(targetSectionIdentifier: string) {
    const targetElement = document.getElementById(targetSectionIdentifier);
    if (targetElement !== null && targetElement !== undefined) {
      setActiveSectionIdentifier(targetSectionIdentifier);
      setNavigationFeedbackText("SCROLLING // " + sectionLabels[targetSectionIdentifier]);
      targetElement.classList.remove("section-focus");
      void targetElement.offsetWidth;
      targetElement.classList.add("section-focus");
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      window.setTimeout(function () {
        targetElement.classList.remove("section-focus");
      }, 1200);
      window.setTimeout(function () {
        setNavigationFeedbackText(null);
      }, 1100);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#ededed] flex flex-col font-sans selection:bg-[#ededed] selection:text-[#0a0a0a]">
      <Navbar
        activeSectionIdentifier={activeSectionIdentifier}
        onNavigateSection={handleNavigateSection}
        themeMode={themeMode}
        onThemeChange={handleThemeChange}
      />
      {navigationFeedbackText !== null && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed left-1/2 top-16 z-40 -translate-x-1/2 border border-[#333333] bg-[#121212] px-3 py-2 font-mono text-[10px] tracking-wider text-[#ededed] shadow-lg"
        >
          {navigationFeedbackText}
        </div>
      )}
      <main className="flex-grow">
        <HeroSection onNavigateSection={handleNavigateSection} />
        <MetricsSection />
        <TestOpsArchitectureSection />
        <STGenShowcaseSection />
        <FullStackShowcaseSection />
        <ExperienceTimelineSection />
        <SkillsMatrixSection />
      </main>
      <Footer />
    </div>
  );
}
