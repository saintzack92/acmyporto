"use client";

import React from "react";
import { candidateProfileData } from "../data/portfolioData";

export default function Footer() {
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <footer className="border-t border-[#222222] bg-[#0a0a0a] py-8 text-[#888888] font-mono text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222222] pb-6">
          <div>
            <div className="font-semibold text-[#ededed]">{candidateProfileData.fullName}</div>
            <div className="text-[11px] text-[#888888] mt-0.5">{candidateProfileData.professionalTitle}</div>
          </div>

          <div className="flex items-center space-x-3 text-[11px]">
            <a
              href={"mailto:" + candidateProfileData.publicContactEmail}
              className="text-[#ededed] hover:underline"
            >
              {candidateProfileData.publicContactEmail}
            </a>
            <span className="text-[#333333]">/</span>
            <span>BASE: {candidateProfileData.geographicLocation}</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#666666]">
          <div>
            COLOPHON // ENGINEERED IN NEXT.JS 16 &amp; TAILWIND CSS // SWISS EDITORIAL GRID SPECIFICATION
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="hover:text-[#ededed] transition-colors cursor-pointer"
          >
            [↑ TOP]
          </button>
        </div>
      </div>
    </footer>
  );
}
