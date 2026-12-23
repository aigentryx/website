"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { OLD_VS_NEW, OPTION_COMPARISON } from "@/data/aigentryx";

export function TestimonialsSwitcher() {
  return (
    <section id="why-aigentryx" className="py-16 sm:py-24 px-3.5 sm:px-8 bg-[#F7F7F4]">
      <div className="max-w-6xl mx-auto space-y-14 sm:space-y-20">
        {/* 1. Old Way vs Aigentryx Way (Side-by-side in one window on mobile & desktop) */}
        <div>
          <div className="text-center space-y-2 mb-6 sm:mb-10">
            <span className="text-xs font-semibold text-[#4785FF]">
              Why businesses switch
            </span>
            <h2 className="font-display text-2xl sm:text-5xl font-bold text-[#0B1E4B]">
              Stop patching broken workflows
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-6">
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-[#0B1E4B]/10 p-3.5 sm:p-8 space-y-2.5 sm:space-y-4">
              <div className="text-[11px] sm:text-xs font-semibold text-[#0B1E4B]/55">
                The old way
              </div>
              <h3 className="text-sm sm:text-xl font-bold text-[#0B1E4B] leading-snug">
                Manual follow-up &amp; rigid SaaS
              </h3>
              <ul className="space-y-2 sm:space-y-3 pt-1">
                {OLD_VS_NEW.oldWay.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 sm:gap-2.5 text-xs sm:text-sm text-[#0B1E4B]/70 leading-snug"
                  >
                    <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#0B1E4B]/40 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl sm:rounded-3xl bg-[#0B1E4B] text-white p-3.5 sm:p-8 space-y-2.5 sm:space-y-4 shadow-xl">
              <div className="text-[11px] sm:text-xs font-semibold text-[#4785FF]">
                The Aigentryx way
              </div>
              <h3 className="text-sm sm:text-xl font-bold leading-snug">
                Custom CRM &amp; AI booking
              </h3>
              <ul className="space-y-2 sm:space-y-3 pt-1">
                {OLD_VS_NEW.aiWay.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-1.5 sm:gap-2.5 text-xs sm:text-sm text-[#EAF1FF]/90 leading-snug"
                  >
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4785FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 2. Honest 3-Column Comparison Table */}
        <div>
          <div className="text-center space-y-3 mb-10">
            <span className="text-xs font-semibold text-[#4785FF]">
              Your options
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              Who should build your AI and CRM?
            </h2>
            <p className="text-sm sm:text-base text-[#0B1E4B]/70 max-w-xl mx-auto">
              An honest comparison. Each option fits a different stage of
              growth.
            </p>
          </div>

          <div className="sm:hidden text-right text-xs font-medium text-[#0B1E4B]/55 mb-2">
            Swipe table to compare →
          </div>
          <div className="overflow-x-auto rounded-3xl bg-white border border-[#0B1E4B]/10 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-[#0B1E4B]/10 text-xs uppercase tracking-wider text-[#0B1E4B]/55">
                  <th className="p-3.5 sm:p-5 font-bold">What matters</th>
                  <th className="p-3.5 sm:p-5 font-bold">DIY AI Tools</th>
                  <th className="p-3.5 sm:p-5 font-bold">Freelancers</th>
                  <th className="p-3.5 sm:p-5 font-bold text-[#4785FF] bg-[#EAF1FF]/50">
                    Aigentryx
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0B1E4B]/8 text-xs sm:text-sm">
                {OPTION_COMPARISON.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-3.5 sm:p-5 font-semibold text-[#0B1E4B]">
                      {row.feature}
                    </td>
                    <td className="p-3.5 sm:p-5 text-[#0B1E4B]/65">{row.diy}</td>
                    <td className="p-3.5 sm:p-5 text-[#0B1E4B]/65">{row.freelancer}</td>
                    <td className="p-3.5 sm:p-5 font-semibold text-[#0B1E4B] bg-[#EAF1FF]/40">
                      {row.aigentryx}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
