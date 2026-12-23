"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ShieldCheck } from "lucide-react";
import { GUARANTEES } from "@/data/aigentryx";

export function GuaranteesAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="guarantees" className="py-24 px-4 sm:px-8 bg-[#F7F7F4]">
      <div className="max-w-5xl mx-auto">
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#4785FF]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Our guarantees</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
            What we put in writing
          </h2>
        </div>

        <div className="divide-y divide-[#0B1E4B]/12 border-y border-[#0B1E4B]/12">
          {GUARANTEES.map((g) => {
            const isOpen = openId === g.id;
            return (
              <div key={g.id} className="py-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-4">
                    <div className="text-3xl sm:text-4xl font-bold text-[#4785FF] tracking-tight">
                      {g.metric}
                    </div>
                  </div>
                  <div className="md:col-span-6 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-bold text-[#0B1E4B]">
                      {g.headline}
                    </h3>
                    <p className="text-sm text-[#0B1E4B]/75 leading-relaxed">
                      {g.summary}
                    </p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : g.id)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#0B1E4B]/15 bg-white text-xs font-semibold text-[#0B1E4B] hover:border-[#4785FF] cursor-pointer transition"
                    >
                      <span>Terms</span>
                      {isOpen ? (
                        <X className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 text-[#4785FF]" />
                      )}
                    </button>
                  </div>
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 md:ml-[33.333%] p-4 rounded-2xl bg-white border border-[#0B1E4B]/10 text-xs sm:text-sm text-[#0B1E4B]/75">
                        {g.terms}
                      </div>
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
