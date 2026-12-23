"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { SYSTEM_BLUEPRINTS, SystemBlueprint } from "@/data/aigentryx";

export function ClinicResultsBento() {
  const [selected, setSelected] = useState<SystemBlueprint | null>(null);

  return (
    <section id="results" className="py-14 sm:py-20 px-3.5 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-5 sm:mb-8">
          <div>
            <span className="text-xs font-semibold text-[#4785FF]">
              System blueprints
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0B1E4B] mt-0.5">
              What we build for you
            </h2>
          </div>
          <p className="text-xs text-[#0B1E4B]/65 max-w-xs">
            Tap any blueprint to inspect deliverables and architecture.
          </p>
        </div>

        {/* Compact Single-Window Bento Grid (2-col on mobile, 6-col on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-2.5 sm:gap-3.5">
          {SYSTEM_BLUEPRINTS.map((item, idx) => {
            const span =
              idx === 0
                ? "col-span-2 md:col-span-3 md:row-span-2"
                : idx === 1 || idx === 2
                  ? "col-span-1 md:col-span-3"
                  : "col-span-1 md:col-span-2";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={`${span} text-left rounded-2xl sm:rounded-3xl bg-gradient-to-br ${item.gradient} border border-[#0B1E4B]/10 p-3.5 sm:p-5 flex flex-col justify-between hover:border-[#4785FF] hover:shadow-md transition cursor-pointer group`}
              >
                <div>
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="text-[11px] font-semibold text-[#4785FF] leading-tight">
                      {item.name}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#0B1E4B]/40 group-hover:text-[#4785FF] transition shrink-0" />
                  </div>
                  <div
                    className={`font-bold text-[#0B1E4B] mt-1 leading-snug ${
                      idx === 0
                        ? "text-base sm:text-xl"
                        : "text-xs sm:text-base"
                    }`}
                  >
                    {item.headlineMetric}
                  </div>
                </div>

                {/* Compact Animated Graphs Inside Each Card */}
                {idx === 0 ? (
                  <div className="mt-3 sm:mt-4 pt-3 border-t border-[#0B1E4B]/10 space-y-2">
                    <div className="grid grid-cols-6 gap-1.5 items-end h-14 sm:h-24">
                      {[28, 36, 44, 62, 82, 100].map((pct, bIdx) => (
                        <div key={bIdx} className="h-full flex items-end">
                          <motion.div
                            initial={{ height: "14%" }}
                            whileInView={{ height: `${pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: bIdx * 0.08 }}
                            className={`w-full rounded-t-lg ${
                              bIdx >= 3 ? "bg-[#4785FF]" : "bg-[#0B1E4B]/18"
                            }`}
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between text-[11px] font-semibold text-[#0B1E4B]/60">
                      <span>Manual</span>
                      <span className="text-[#4785FF]">Custom CRM + AI</span>
                    </div>
                  </div>
                ) : idx === 1 ? (
                  <div className="mt-3 pt-2.5 border-t border-[#0B1E4B]/10 flex items-center justify-between gap-2">
                    <svg viewBox="0 0 140 36" className="w-20 sm:w-28 h-7 overflow-visible shrink-0">
                      <motion.path
                        d="M2 30 C 28 30, 38 10, 70 14 C 98 18, 114 4, 138 4"
                        fill="none"
                        stroke="#4785FF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.0, ease: "easeOut" }}
                      />
                    </svg>
                    <span className="px-2 py-0.5 rounded-full bg-white/90 border border-[#0B1E4B]/10 text-[11px] font-semibold text-[#0B1E4B] whitespace-nowrap">
                      <strong className="text-[#4785FF]">&lt; 60s</strong>
                    </span>
                  </div>
                ) : idx === 2 ? (
                  <div className="mt-3 pt-2.5 border-t border-[#0B1E4B]/10 space-y-1.5">
                    <div className="h-2 w-full rounded-full bg-[#0B1E4B]/10 overflow-hidden">
                      <motion.div
                        initial={{ width: "15%" }}
                        whileInView={{ width: "92%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className="h-full rounded-full bg-[#4785FF]"
                      />
                    </div>
                    <div className="text-[11px] font-semibold text-[#4785FF]">
                      Instant handoff
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2">
                    <div className="flex items-end gap-1 h-7 sm:h-9">
                      {[40, 65, 55, 85, 95].map((h, bIdx) => (
                        <motion.div
                          key={bIdx}
                          initial={{ height: "20%" }}
                          whileInView={{ height: `${h}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.6, delay: bIdx * 0.07 }}
                          className="flex-1 rounded-t-sm bg-[#4785FF]/80"
                        />
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.stats.slice(0, 1).map((st) => (
                        <span
                          key={st.label}
                          className="px-2 py-0.5 rounded-full bg-white/90 border border-[#0B1E4B]/10 text-[11px] font-semibold text-[#0B1E4B]"
                        >
                          <strong className="text-[#4785FF]">{st.value}</strong>{" "}
                          {st.label}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0E17]/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selected.name}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-7 sm:p-8 shadow-2xl border border-[#0B1E4B]/10 relative"
            >
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#F7F7F4] flex items-center justify-center hover:bg-[#EAF1FF] cursor-pointer"
              >
                <X className="w-4 h-4 text-[#0B1E4B]" />
              </button>

              <span className="text-xs font-semibold text-[#4785FF]">
                {selected.category} · {selected.name}
              </span>
              <h3 className="text-2xl font-bold text-[#0B1E4B] mt-1 mb-3">
                {selected.headlineMetric}
              </h3>
              <p className="text-sm text-[#0B1E4B]/75 leading-relaxed mb-5">
                {selected.summary}
              </p>

              <div className="space-y-2 mb-6">
                {selected.deliverables.map((d) => (
                  <div
                    key={d}
                    className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#F7F7F4] text-xs sm:text-sm font-medium text-[#0B1E4B]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4785FF] shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <a
                href="#book"
                onClick={() => setSelected(null)}
                className="min-h-[44px] flex items-center justify-center w-full text-center py-3 rounded-full bg-[#0B1E4B] hover:bg-[#4785FF] text-white text-sm font-semibold transition"
              >
                Scope this system on a free call →
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
