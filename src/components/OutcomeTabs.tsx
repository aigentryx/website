"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Calculator } from "lucide-react";

const OUTCOME_TABS = [
  {
    id: "custom-crm",
    label: "Custom CRM",
    headline: "Built for how your team actually works",
    copy: "No bloated SaaS menus or per-seat taxes, just your exact pipeline, client portal, and booking rules.",
    metric: "$0",
    metricLabel: "Recurring per-seat CRM software fees",
  },
  {
    id: "speed",
    label: "Speed to lead",
    headline: "Never lose a lead to silence",
    copy: "Missed calls and web enquiries receive a helpful, clearly automated reply in under 60 seconds.",
    metric: "< 60s",
    metricLabel: "Automated SMS & email response",
  },
  {
    id: "booking",
    label: "Booked calls",
    headline: "Frictionless calendar conversion",
    copy: "Embedded estimators and live calendars let qualified prospects book without back-and-forth.",
    metric: "24/7",
    metricLabel: "Autonomous qualification & booking",
  },
  {
    id: "sync",
    label: "Zero manual entry",
    headline: "Connect every tool cleanly",
    copy: "Whether custom-built or integrated with QuickBooks, Slack, and Stripe, data flows automatically.",
    metric: "100%",
    metricLabel: "Automated lead-to-invoice handoff",
  },
  {
    id: "approvals",
    label: "Human control",
    headline: "AI speed with human approval gates",
    copy: "Agents draft and route while your team keeps full sign-off on sensitive client decisions.",
    metric: "20+ hrs",
    metricLabel: "Reclaimed weekly across ops",
  },
  {
    id: "ownership",
    label: "Ownership",
    headline: "Zero vendor lock-in",
    copy: "Everything runs in your own repositories, servers, and accounts with full admin ownership.",
    metric: "100%",
    metricLabel: "Client-owned code & data",
  },
];

export function OutcomeTabs() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [missedWeekly, setMissedWeekly] = useState(6);
  const [avgDealVal, setAvgDealVal] = useState(1200);

  const tab = OUTCOME_TABS[activeIdx];
  const recoveredMonthly = Math.round(missedWeekly * 4.3 * 0.35 * avgDealVal);

  return (
    <section id="outcome" className="py-16 sm:py-24 px-3.5 sm:px-8 bg-[#F7F7F4]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <span className="text-xs font-semibold text-[#4785FF]">
              The outcome
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B] mt-1">
              Measured operational clarity
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous outcome"
              onClick={() =>
                setActiveIdx(
                  (activeIdx - 1 + OUTCOME_TABS.length) % OUTCOME_TABS.length
                )
              }
              className="w-11 h-11 rounded-full border border-[#0B1E4B]/15 bg-white flex items-center justify-center hover:border-[#4785FF] cursor-pointer transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Next outcome"
              onClick={() => setActiveIdx((activeIdx + 1) % OUTCOME_TABS.length)}
              className="w-11 h-11 rounded-full border border-[#0B1E4B]/15 bg-white flex items-center justify-center hover:border-[#4785FF] cursor-pointer transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:flex sm:flex-wrap gap-2 mb-6 sm:mb-8">
          {OUTCOME_TABS.map((t, idx) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`min-h-[40px] px-2.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap text-center ${
                activeIdx === idx
                  ? "bg-[#0B1E4B] text-white"
                  : "bg-white border border-[#0B1E4B]/10 text-[#0B1E4B]/75 hover:border-[#4785FF]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-3xl bg-white border border-[#0B1E4B]/10 p-7 sm:p-9 flex flex-col justify-between shadow-sm">
            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0B1E4B]">
                {tab.headline}
              </h3>
              <p className="text-[#0B1E4B]/75 leading-relaxed">{tab.copy}</p>
            </div>
            <div className="pt-8 mt-8 border-t border-[#0B1E4B]/10 flex items-baseline justify-between gap-4">
              <div>
                <div className="text-4xl sm:text-5xl font-bold text-[#4785FF] tabular-nums">
                  {tab.metric}
                </div>
                <div className="text-xs text-[#0B1E4B]/65 mt-1">
                  {tab.metricLabel}
                </div>
              </div>
              <a
                href="#book"
                className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full bg-[#EAF1FF] text-[#0B1E4B] text-xs font-bold hover:bg-[#4785FF] hover:text-white transition shrink-0"
              >
                Book audit →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-[#0B1E4B] to-[#132E6E] text-white p-7 sm:p-9 flex flex-col justify-between shadow-lg">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4785FF] mb-2">
                <Calculator className="w-3.5 h-3.5" />
                <span>Booking ROI calculator</span>
              </div>
              <h3 className="text-xl font-bold mb-5">
                Estimate revenue lost to missed enquiries
              </h3>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#EAF1FF]/80">
                      Missed calls / slow replies per week
                    </span>
                    <span className="font-bold tabular-nums">
                      {missedWeekly} enquiries
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={25}
                    value={missedWeekly}
                    onChange={(e) => setMissedWeekly(Number(e.target.value))}
                    className="aig-slider w-full"
                    aria-label="Missed enquiries per week"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-2">
                    <span className="text-[#EAF1FF]/80">
                      Average client / deal value
                    </span>
                    <span className="font-bold tabular-nums">
                      ${avgDealVal.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={5000}
                    step={100}
                    value={avgDealVal}
                    onChange={(e) => setAvgDealVal(Number(e.target.value))}
                    className="aig-slider w-full"
                    aria-label="Average deal value"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#EAF1FF]/70">
                  Est. recoverable monthly revenue (35% conversion)
                </div>
                <div className="text-3xl font-bold text-[#4785FF] tabular-nums mt-0.5">
                  +${recoveredMonthly.toLocaleString()}/mo
                </div>
              </div>
              <a
                href="#book"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#4785FF] hover:bg-white hover:text-[#0B1E4B] text-white text-xs font-bold transition text-center shrink-0"
              >
                Recover this revenue →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
