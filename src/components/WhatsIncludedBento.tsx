"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Plus, X, Cpu } from "lucide-react";
import { INCLUDED_EXTRA_PILLS } from "@/data/aigentryx";

export function WhatsIncludedBento() {
  const [activePill, setActivePill] = useState<string | null>(null);
  const selectedExtra = INCLUDED_EXTRA_PILLS.find((p) => p.id === activePill);

  return (
    <section id="included" className="py-24 px-4 sm:px-8 bg-[#F7F7F4]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1E4B]/70">
              <Layers className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>What&apos;s included</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              AI agents, and{" "}
              <span className="text-[#4785FF] block">
                the systems they work in.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-[#0B1E4B]/75 max-w-md pt-1">
              We build the agents and custom MCP connectors that put AI to work
              in your CRM, QuickBooks, calendar, and inbox.
            </p>
          </div>

          <motion.a
            href="#results"
            whileHover={{ y: -3 }}
            className="lg:col-span-6 rounded-3xl bg-white border border-[#0B1E4B]/10 p-6 sm:p-7 hover:border-[#4785FF] transition group block"
          >
            <div className="flex items-center justify-between text-xs mb-5">
              <span className="font-bold text-[#0B1E4B]">System Architecture</span>
              <span className="text-[#0B1E4B]/50">Full ownership</span>
            </div>
            <div className="grid grid-cols-2 gap-6 pb-5 border-b border-[#0B1E4B]/10">
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#4785FF]">
                  &lt; 60s
                </div>
                <div className="text-xs text-[#0B1E4B]/65 mt-1">
                  Automated lead response
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-bold text-[#4785FF]">
                  100%
                </div>
                <div className="text-xs text-[#0B1E4B]/65 mt-1">
                  Client-owned CRM &amp; code
                </div>
              </div>
            </div>
            <div className="pt-4 text-xs font-semibold text-[#0B1E4B] underline underline-offset-4 group-hover:text-[#4785FF]">
              Explore system blueprints
            </div>
          </motion.a>
        </div>

        {/* Top 2 Large Cards with Animated Mockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover="hovered"
            className="rounded-3xl bg-gradient-to-br from-[#EAF1FF] to-[#DCE8FF] border border-[#0B1E4B]/8 pt-7 px-7 pb-0 overflow-hidden flex flex-col justify-between min-h-[340px]"
          >
            <div className="space-y-2.5 max-w-md">
              <h3 className="text-xl font-bold text-[#0B1E4B]">
                AI Receptionist &amp; Booking Flow
              </h3>
              <p className="text-xs sm:text-sm text-[#0B1E4B]/75 leading-relaxed">
                Answers every call and chat, qualifies leads, books into your
                calendar, and logs everything in your CRM 24/7.
              </p>
              <a
                href="#estimator"
                className="inline-block text-xs font-semibold text-[#0B1E4B] underline underline-offset-4 pt-1 hover:text-[#4785FF]"
              >
                Try the scope estimator
              </a>
            </div>

            <motion.div
              variants={{ hovered: { y: -8 } }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="mt-6 bg-white rounded-t-2xl border border-b-0 border-[#0B1E4B]/10 shadow-lg overflow-hidden"
            >
              <div className="flex items-center gap-1.5 px-3.5 py-2 border-b border-[#0B1E4B]/8">
                <span className="w-2 h-2 rounded-full bg-[#0B1E4B]/20" />
                <span className="w-2 h-2 rounded-full bg-[#0B1E4B]/20" />
                <span className="w-2 h-2 rounded-full bg-[#0B1E4B]/20" />
                <span className="ml-2 text-xs font-bold text-[#0B1E4B]">
                  Aigentryx Booking Engine
                </span>
              </div>
              <div className="p-5 bg-gradient-to-r from-[#0B1E4B] to-[#1D3E8E] text-white flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold">24/7 Lead Qualification</div>
                  <div className="mt-2 inline-block px-3 py-1 rounded-full bg-[#4785FF] text-[11px] font-semibold">
                    Book Strategy Call
                  </div>
                </div>
                <div className="w-16 h-12 rounded-xl bg-white/10 border border-white/15" />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08 }}
            whileHover="hovered"
            className="rounded-3xl bg-gradient-to-br from-[#F0F4FF] to-[#E2ECFF] border border-[#0B1E4B]/8 pt-7 px-7 pb-0 overflow-hidden flex flex-col justify-between min-h-[340px]"
          >
            <div className="space-y-2.5 max-w-md">
              <h3 className="text-xl font-bold text-[#0B1E4B]">
                Stack-Native AI &amp; Custom MCP
              </h3>
              <p className="text-xs sm:text-sm text-[#0B1E4B]/75 leading-relaxed">
                Custom agents and MCP connectors that run inside GoHighLevel,
                Zapier, Make, n8n, QuickBooks, and Claude.
              </p>
            </div>

            <div className="mt-6 relative h-44 rounded-t-2xl bg-white/80 border border-b-0 border-[#0B1E4B]/10 overflow-hidden flex flex-col items-center justify-center px-6">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 w-full max-w-xs bg-white rounded-full px-4 py-2.5 shadow-md border border-[#0B1E4B]/10 flex items-center gap-2 text-xs text-[#0B1E4B]"
              >
                <Cpu className="w-3.5 h-3.5 text-[#4785FF]" />
                <span>CRM ↔ QuickBooks ↔ Calendar</span>
              </motion.div>
              <motion.div
                variants={{ hovered: { scale: 1.05 } }}
                className="relative z-10 mt-3 px-4 py-1.5 rounded-full bg-[#0B1E4B] text-white text-xs font-bold shadow-md"
              >
                100% in your accounts
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Middle 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
          {[
            {
              href: "#responses",
              title: "AI chatbots & voice",
              copy: "Website and support chat grounded in your own knowledge base that qualifies and books the next step.",
              bg: "bg-white",
            },
            {
              href: "#quotes",
              title: "Workflow automation",
              copy: "Rate-limited webhooks, error fallbacks, and multi-step syncs across GoHighLevel, Zapier, Make, and n8n.",
              bg: "bg-[#EAF1FF]/60",
            },
            {
              href: "#follow-ups",
              title: "AI consulting & roadmap",
              copy: "Start with a free AI Stack Audit and a fixed-price written blueprint before anything is built.",
              bg: "bg-white",
            },
          ].map((c, idx) => (
            <motion.a
              key={c.title}
              href={c.href}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              whileHover={{ y: -4 }}
              className={`rounded-3xl ${c.bg} border border-[#0B1E4B]/10 p-6 hover:border-[#4785FF] hover:shadow-md transition block`}
            >
              <h3 className="text-lg font-bold text-[#0B1E4B] mb-2">
                {c.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#0B1E4B]/70 leading-relaxed">
                {c.copy}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Bottom 4 Expandable Feature Pills */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {INCLUDED_EXTRA_PILLS.map((pill) => {
            const isOpen = activePill === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActivePill(isOpen ? null : pill.id)}
                className={`px-4 py-3.5 rounded-2xl border text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
                  isOpen
                    ? "bg-[#0B1E4B] text-white border-[#0B1E4B]"
                    : "bg-white text-[#0B1E4B] border-[#0B1E4B]/10 hover:border-[#4785FF]"
                }`}
              >
                <span>{pill.label}</span>
                {isOpen ? (
                  <X className="w-4 h-4 shrink-0" />
                ) : (
                  <Plus className="w-4 h-4 text-[#4785FF] shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedExtra && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mt-3 p-6 rounded-3xl bg-white border border-[#4785FF]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-2xl">
                  <div className="text-base font-bold text-[#0B1E4B]">
                    {selectedExtra.title}
                  </div>
                  <p className="text-sm text-[#0B1E4B]/75">
                    {selectedExtra.description}
                  </p>
                </div>
                <a
                  href={selectedExtra.href}
                  className="px-4 py-2 rounded-full bg-[#4785FF] text-white text-xs font-semibold shrink-0 hover:bg-[#0B1E4B] transition"
                >
                  See how it works →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
