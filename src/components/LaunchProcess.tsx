"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";

const LAUNCH_STAGES = [
  {
    id: "audit",
    num: "01",
    shortLabel: "Audit",
    label: "Phase 1 · Audit",
    title: "Find bottlenecks & lay the blueprint.",
    description:
      "We audit your tools, trace webhooks and data flows, and deliver a written system spec, timeline, and fixed-price SLA before any build begins.",
    docTitle: "System Spec",
    docSub: "Payload Map & SLA",
  },
  {
    id: "sandbox",
    num: "02",
    shortLabel: "Sandbox",
    label: "Phase 2 · Sandbox",
    title: "Orchestrate & wire in isolated staging.",
    description:
      "We build inside an isolated staging sandbox so live customer records are never touched, connecting your CRM, APIs, and AI agents with human approval gates.",
    docTitle: "Staging Sandbox",
    docSub: "Records Untouched",
  },
  {
    id: "launch",
    num: "03",
    shortLabel: "Launch",
    label: "Phase 3 · Launch",
    title: "Verify QA, cutover & 24/7 monitoring.",
    description:
      "We load-test edge cases and failure alerts, switch on production inside your own accounts, hand over to your team, and monitor 24/7.",
    docTitle: "Production Live",
    docSub: "Owned By You",
  },
];

export function LaunchProcess() {
  const [stageIdx, setStageIdx] = useState(1);
  const [folderHovered, setFolderHovered] = useState(false);
  const stage = LAUNCH_STAGES[stageIdx];

  return (
    <section
      id="launch"
      className="py-20 sm:py-32 px-4 sm:px-8 bg-[#F7F7F4] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              From audit to{" "}
              <span className="text-[#4785FF] block">live in your stack.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#0B1E4B]/75">
              Every build follows our sandbox-first engineering sequence.{" "}
              <a
                href="#guarantees"
                className="font-semibold text-[#0B1E4B] underline underline-offset-4 hover:text-[#4785FF] inline-block py-1"
              >
                See our guarantees
              </a>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 border-b border-[#0B1E4B]/10 pb-2 pt-2">
            {LAUNCH_STAGES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStageIdx(idx)}
                className={`text-left min-h-[44px] py-2 relative cursor-pointer transition text-xs sm:text-sm ${
                  stageIdx === idx
                    ? "text-[#0B1E4B] font-bold"
                    : "text-[#0B1E4B]/45 hover:text-[#0B1E4B]"
                }`}
              >
                <span className="mr-1 text-[#4785FF]">{s.num}</span>
                <span className="sm:hidden">{s.shortLabel}</span>
                <span className="hidden sm:inline">{s.label}</span>
                {stageIdx === idx && (
                  <motion.div
                    layoutId="launch-underline"
                    className="absolute bottom-[-9px] left-0 right-0 h-[2.5px] bg-[#4785FF] rounded-full"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={stage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-3 pt-1"
            >
              <h3 className="text-xl sm:text-2xl font-bold text-[#0B1E4B]">
                {stage.title}
              </h3>
              <p className="text-sm sm:text-base text-[#0B1E4B]/75 leading-relaxed max-w-md">
                {stage.description}
              </p>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* True 3D Animated Launch Folder (mobile-safe sizing) */}
        <div
          className="lg:col-span-6 flex items-center justify-center py-6 sm:py-8"
          style={{ perspective: 1100 }}
        >
          <motion.div
            onHoverStart={() => setFolderHovered(true)}
            onHoverEnd={() => setFolderHovered(false)}
            onClick={() => setStageIdx((stageIdx + 1) % LAUNCH_STAGES.length)}
            whileHover={{ scale: 1.03 }}
            className="relative w-full max-w-[330px] sm:max-w-[410px] h-[270px] sm:h-[310px] cursor-pointer"
          >
            <div className="absolute -inset-4 rounded-full bg-[#4785FF]/15 blur-3xl pointer-events-none" />

            {/* Folder Back & Tab */}
            <div className="absolute inset-x-3 sm:inset-x-4 top-4 bottom-8 rounded-3xl bg-[#0B1E4B] shadow-xl" />
            <div className="absolute left-3 sm:left-4 top-0 w-32 sm:w-36 h-10 rounded-t-2xl bg-[#0B1E4B]" />

            {/* Peeking Document Sheets */}
            <AnimatePresence mode="wait">
              <motion.div
                key={stage.id}
                data-gsap-folder-sheets
                initial={{ opacity: 0, y: 34 }}
                animate={{
                  opacity: 1,
                  y: folderHovered ? -14 : 0,
                }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative z-10"
              >
                <motion.div
                  animate={{ rotate: folderHovered ? -6 : -3 }}
                  className="absolute left-5 sm:left-8 top-6 w-40 sm:w-52 h-40 sm:h-44 bg-white rounded-2xl p-3.5 sm:p-4 shadow-md border border-[#0B1E4B]/10"
                >
                  <div className="text-[11px] sm:text-xs font-bold text-[#4785FF]">
                    {stage.docTitle}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#0B1E4B] mt-1 leading-snug">
                    {stage.docSub}
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-2 w-4/5 rounded bg-[#EAF1FF]" />
                    <div className="h-2 w-3/5 rounded bg-[#EAF1FF]" />
                  </div>
                </motion.div>

                <motion.div
                  animate={{ rotate: folderHovered ? 7 : 3 }}
                  className="absolute right-5 sm:right-7 top-4 w-36 sm:w-44 h-36 sm:h-40 rounded-2xl bg-gradient-to-br from-[#4785FF] to-[#1D3E8E] p-3.5 sm:p-4 shadow-md border-2 border-white flex flex-col justify-end text-white"
                >
                  <div className="text-[11px] font-semibold opacity-85">
                    QA Gate Passed
                  </div>
                  <div className="text-xs font-bold">Built in your stack</div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* 3D Tilting Front Folder Flap */}
            <motion.div
              data-gsap-folder-flap
              animate={{
                rotateX: folderHovered ? -22 : -6,
              }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              style={{ transformOrigin: "bottom center" }}
              className="absolute inset-x-1 sm:inset-x-2 bottom-2 top-20 sm:top-24 z-20 rounded-3xl bg-gradient-to-br from-[#EAF1FF] via-[#BDD4FF] to-[#4785FF]/85 border border-white/60 shadow-2xl p-5 sm:p-6 flex items-start justify-between"
            >
              <div>
                <span className="text-lg sm:text-xl font-bold text-[#0B1E4B] block">
                  Launch files
                </span>
                <span className="text-xs text-[#0B1E4B]/65">
                  Tap folder to step through
                </span>
              </div>
            </motion.div>

            {/* Checkmark Badge */}
            <motion.div
              data-gsap-folder-badge
              animate={{
                rotate: folderHovered ? 12 : 0,
                scale: stageIdx === 2 || folderHovered ? 1.08 : 1,
              }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="absolute right-0 bottom-0 z-30 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#0B1E4B] border-4 border-white shadow-xl flex items-center justify-center"
            >
              <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full border border-dashed border-white/40 flex items-center justify-center">
                <Check className="w-6 h-6 sm:w-7 sm:h-7 text-white stroke-[3]" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
