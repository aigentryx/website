"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/aigentryx";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="questions" className="py-24 px-4 sm:px-8 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28 space-y-4">
            <span className="text-xs font-semibold text-[#4785FF]">
              FAQ
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B] leading-tight">
              Before you book
            </h2>
            <p className="text-sm sm:text-base text-[#0B1E4B]/75 max-w-sm">
              Still have a question about how Aigentryx fits your business?
              Bring it to your free 15-minute audit call.
            </p>
            <div className="pt-2">
              <a
                href="#book"
                className="min-h-[44px] inline-flex items-center px-5 py-3 rounded-full bg-[#0B1E4B] hover:bg-[#4785FF] text-white text-xs sm:text-sm font-semibold transition"
              >
                Book your growth audit →
              </a>
            </div>
          </div>
        </div>

        {/* Right Accordion */}
        <div className="lg:col-span-7 divide-y divide-[#0B1E4B]/12 border-y border-[#0B1E4B]/12">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-3">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full min-h-[44px] py-2 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="text-base sm:text-lg font-bold text-[#0B1E4B] group-hover:text-[#4785FF] transition">
                    {item.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F7F7F4] flex items-center justify-center shrink-0 text-[#0B1E4B]">
                    {isOpen ? (
                      <Minus className="w-4 h-4 text-[#4785FF]" />
                    ) : (
                      <Plus className="w-4 h-4 text-[#4785FF]" />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="pt-3 pr-8 text-sm text-[#0B1E4B]/75 leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
