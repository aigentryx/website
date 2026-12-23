"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Sparkles,
  CheckCircle2,
  CalendarCheck,
  Send,
  ArrowRight,
  RotateCcw,
  LayoutGrid,
  Bell,
  FileText,
  Globe,
} from "lucide-react";

const STEPS = [
  { id: "website", num: "01" },
  { id: "search", num: "02" },
  { id: "estimator", num: "03" },
  { id: "responses", num: "04" },
  { id: "quotes", num: "05" },
  { id: "follow-ups", num: "06" },
];

export function ServicesScrollytelling() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState("website");
  const [railVisible, setRailVisible] = useState(false);
  const [stickyDark, setStickyDark] = useState(false);

  const prevStepRef = useRef("website");
  const prevRailRef = useRef(false);
  const prevDarkRef = useRef(false);

  const [websiteClient, setWebsiteClient] = useState<"apex" | "dently">("apex");
  const [stackLayer, setStackLayer] = useState<"ghl" | "mcp">("ghl");
  const [estStep, setEstStep] = useState<1 | 2>(1);
  const [serviceType, setServiceType] = useState("AI Receptionist + CRM");
  const [workflows, setWorkflows] = useState(4);
  const [leadChannel, setLeadChannel] = useState<"web" | "missed">("web");
  const [planView, setPlanView] = useState<"builder" | "customer">("customer");
  const [includeAddon, setIncludeAddon] = useState(true);
  const [planAccepted, setPlanAccepted] = useState(true);
  const [followUpStatus, setFollowUpStatus] = useState<"open" | "booked">("open");

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total > 0 && progressRef.current) {
        const ratio = Math.min(1, Math.max(0, -rect.top / total));
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      const inView =
        rect.top <= window.innerHeight * 0.45 &&
        rect.bottom >= window.innerHeight * 0.35;
      if (inView !== prevRailRef.current) {
        prevRailRef.current = inView;
        setRailVisible(inView);
      }

      const quotesEl = document.getElementById("quotes");
      if (quotesEl) {
        const qr = quotesEl.getBoundingClientRect();
        const isDark = qr.top <= 135 && qr.bottom >= 135;
        if (isDark !== prevDarkRef.current) {
          prevDarkRef.current = isDark;
          setStickyDark(isDark);
        }
      }

      for (const s of STEPS) {
        const el = document.getElementById(s.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (
          r.top <= window.innerHeight * 0.45 &&
          r.bottom >= window.innerHeight * 0.25
        ) {
          if (s.id !== prevStepRef.current) {
            prevStepRef.current = s.id;
            setActiveStep(s.id);
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const hrsMin = workflows * 3;
  const hrsMax = workflows * 5;
  const moduleCount = includeAddon ? 3 : 2;

  return (
    <section ref={containerRef} id="services" className="relative bg-[#F7F7F4]">
      {/* Sticky Sub-Header hidden for now */}

      {/* Scoped Left Step Rail */}
      <div
        className={`hidden xl:flex flex-col gap-3 fixed left-6 top-1/2 -translate-y-1/2 z-20 transition-opacity duration-200 ${
          railVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {STEPS.map((s) => {
          const active = activeStep === s.id;
          return (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`flex items-center gap-2 text-[11px] font-semibold tabular-nums transition ${
                active ? "text-[#0B1E4B]" : "text-[#0B1E4B]/35 hover:text-[#0B1E4B]"
              }`}
            >
              <span>{s.num}</span>
              <span
                className={`h-[1.5px] transition-all ${
                  active ? "w-4 bg-[#4785FF]" : "w-2 bg-[#0B1E4B]/20"
                }`}
              />
            </a>
          );
        })}
        <a
          href="#included"
          aria-label="All inclusions"
          className="text-[#0B1E4B]/40 hover:text-[#4785FF] pt-1 transition"
        >
          <LayoutGrid className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* 01: CONVERSION SYSTEMS */}
      <div id="website" className="sm:min-h-[70vh] flex items-center py-10 sm:py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-3 sm:space-y-5"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1E4B]/70">
              <Globe className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>AI agents &amp; conversion websites</span>
            </div>
            <h2 className="font-display text-2xl sm:text-5xl font-bold text-[#0B1E4B]">
              Turn traffic into booked calls,{" "}
              <span className="text-[#4785FF]">not static forms</span>
            </h2>
            <p className="text-sm sm:text-base text-[#0B1E4B]/75 leading-relaxed">
              We build conversion websites and AI booking flows that capture
              enquiries, qualify intent, and book straight into your calendar
              and CRM, without adding another dashboard.
            </p>
            <a
              href="#guarantees"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1E4B] underline decoration-[#4785FF] underline-offset-4 hover:text-[#4785FF]"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4785FF]" />
              100% owned inside your accounts
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-white border border-[#0B1E4B]/8 p-5 sm:p-9 shadow-[0_24px_60px_-20px_rgba(11,30,75,0.12)]">
              <div className="flex items-center justify-between gap-2 mb-5 sm:mb-7">
                <div className="inline-flex p-1 rounded-full bg-[#F7F7F4] border border-[#0B1E4B]/8">
                  <button
                    type="button"
                    onClick={() => setWebsiteClient("apex")}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                      websiteClient === "apex"
                        ? "bg-[#0B1E4B] text-white"
                        : "text-[#0B1E4B]/65"
                    }`}
                  >
                    Custom CRM
                  </button>
                  <button
                    type="button"
                    onClick={() => setWebsiteClient("dently")}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
                      websiteClient === "dently"
                        ? "bg-[#0B1E4B] text-white"
                        : "text-[#0B1E4B]/65"
                    }`}
                  >
                    AI Receptionist
                  </button>
                </div>
                <span className="hidden sm:inline text-xs text-[#0B1E4B]/50">
                  Target outcome
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-end">
                <div>
                  <motion.div
                    key={websiteClient}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl sm:text-6xl font-bold text-[#4785FF] tracking-tight tabular-nums"
                  >
                    {websiteClient === "apex" ? "100%" : "< 60s"}
                  </motion.div>
                  <p className="text-sm font-semibold text-[#0B1E4B] mt-2">
                    {websiteClient === "apex"
                      ? "Custom-built & owned by you"
                      : "Speed-to-lead automated reply"}
                  </p>
                </div>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs text-[#0B1E4B]/55">
                      <span>Manual follow-up</span>
                      <span>Days</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#EAF1FF] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "32%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="h-full rounded-full bg-[#0B1E4B]/25"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-[#0B1E4B]">
                      <span>With Aigentryx</span>
                      <span>&lt; 60 sec</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#EAF1FF] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "92%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: "easeOut" }}
                        className="h-full rounded-full bg-[#4785FF]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 02: STACK-NATIVE AI & 3D LAYERED ARCHITECTURE */}
      <div id="search" className="sm:min-h-[70vh] flex items-center py-10 sm:py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1" style={{ perspective: 1200 }}>
            <motion.div
              initial={{ opacity: 0, rotateX: 8, y: 20 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ rotateY: -2, rotateX: 2 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl bg-gradient-to-br from-[#EAF1FF] via-white to-[#DCE8FF] border border-[#0B1E4B]/10 p-6 sm:p-8 shadow-lg"
            >
              <div className="grid grid-cols-2 p-1 rounded-2xl bg-[#F7F7F4] mb-6 text-xs font-semibold max-w-sm">
                <button
                  type="button"
                  onClick={() => setStackLayer("ghl")}
                  className={`py-2 px-3 rounded-xl transition cursor-pointer ${
                    stackLayer === "ghl"
                      ? "bg-[#0B1E4B] text-white"
                      : "text-[#0B1E4B]/65"
                  }`}
                >
                  Custom CRM (From Scratch)
                </button>
                <button
                  type="button"
                  onClick={() => setStackLayer("mcp")}
                  className={`py-2 px-3 rounded-xl transition cursor-pointer ${
                    stackLayer === "mcp"
                      ? "bg-[#0B1E4B] text-white"
                      : "text-[#0B1E4B]/65"
                  }`}
                >
                  Integrate Existing Stack
                </button>
              </div>

              <AnimatePresence mode="wait">
                {stackLayer === "ghl" ? (
                  <motion.div
                    key="ghl"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="space-y-2.5"
                  >
                    {[
                      { tool: "Custom Pipeline & Database", status: "Zero per-seat SaaS fees" },
                      { tool: "Built-in Calendar & Stripe", status: "Instant booking & deposits" },
                      { tool: "Client Portal & AI Inbox", status: "100% owned by you" },
                    ].map((row, idx) => (
                      <motion.div
                        key={row.tool}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        whileHover={{ x: 6, scale: 1.01 }}
                        className="bg-white rounded-2xl p-4 border border-[#0B1E4B]/8 flex items-center justify-between shadow-xs"
                      >
                        <span className="text-sm font-bold text-[#0B1E4B]">
                          {row.tool}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4785FF]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4785FF] animate-pulse" />
                          {row.status}
                        </span>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="mcp"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="bg-white rounded-2xl border border-[#0B1E4B]/10 p-6 space-y-3 shadow-sm"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#4785FF]">
                      <Sparkles className="w-3.5 h-3.5" /> Custom MCP Connector
                    </div>
                    <p className="text-sm font-bold text-[#0B1E4B]">
                      Claude reads live CRM context, drafts quotes, and waits
                      for human approval before sending.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#EAF1FF] text-xs font-semibold text-[#0B1E4B]">
                        Zero new logins
                      </span>
                      <span className="px-3 py-1 rounded-full bg-[#EAF1FF] text-xs font-semibold text-[#0B1E4B]">
                        Human approval gate
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 order-1 lg:order-2 space-y-5"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1E4B]/70">
              <Cpu className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Custom CRMs &amp; integrations</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              Built from scratch, or wired into your stack.
            </h2>
            <p className="text-[#0B1E4B]/75 leading-relaxed">
              Need a custom CRM, portal, and database engineered from scratch?
              We build it. Already using HubSpot, GoHighLevel, QuickBooks, or
              Slack? We wire AI agents directly into them.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 03: VISUAL SCOPE ESTIMATOR */}
      <div id="estimator" className="sm:min-h-[70vh] flex items-center py-10 sm:py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1E4B]/70">
              <FileText className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Built into your website</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              Qualify scope &amp;{" "}
              <span className="text-[#4785FF]">impact before the call.</span>
            </h2>
            <p className="text-[#0B1E4B]/75 leading-relaxed">
              Prospects select what they need, see estimated time saved, and
              book straight onto your calendar, sending clean, structured data
              to your CRM.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <motion.div
              whileHover={{ y: -3 }}
              className="sm:col-span-7 bg-white rounded-3xl border border-[#0B1E4B]/10 p-6 shadow-md"
            >
              <div className="flex items-center justify-between text-xs text-[#0B1E4B]/55 mb-3">
                <span className="font-bold text-[#0B1E4B]">Scope Estimator</span>
                <span>Question {estStep} of 2</span>
              </div>
              <AnimatePresence mode="wait">
                {estStep === 1 ? (
                  <motion.div
                    key="est1"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className="space-y-2.5"
                  >
                    <div className="text-sm font-bold text-[#0B1E4B] mb-2">
                      What are you looking to automate?
                    </div>
                    {[
                      "AI Receptionist + CRM",
                      "Custom MCP + Agents",
                      "Full Workflow Stack",
                    ].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setServiceType(opt);
                          setEstStep(2);
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#0B1E4B]/12 hover:border-[#4785FF] hover:bg-[#EAF1FF]/40 text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition"
                      >
                        <span>{opt}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#4785FF]" />
                      </button>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="est2"
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#0B1E4B]">
                        Connected tools / workflows: {workflows}
                      </span>
                      <button
                        type="button"
                        onClick={() => setEstStep(1)}
                        className="text-xs text-[#4785FF] underline cursor-pointer"
                      >
                        Change
                      </button>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      value={workflows}
                      onChange={(e) => setWorkflows(Number(e.target.value))}
                      className="aig-slider w-full"
                      aria-label="Connected workflows"
                    />
                    <div className="p-3.5 rounded-2xl bg-[#EAF1FF]/70 flex items-center justify-between">
                      <span className="text-xs text-[#0B1E4B]/70">
                        Est. time saved
                      </span>
                      <span className="text-base font-bold text-[#0B1E4B] tabular-nums">
                        {hrsMin}–{hrsMax} hrs/wk
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="sm:col-span-5 bg-[#0B1E4B] text-white rounded-3xl p-5 shadow-xl space-y-2.5"
            >
              <div className="text-xs font-semibold text-[#4785FF]">
                Logged to your CRM
              </div>
              <div className="text-sm font-bold">Alex M. · New Lead</div>
              <div className="text-xs text-[#EAF1FF]/80 space-y-1">
                <div>{serviceType}</div>
                <div>
                  {workflows} workflows · {hrsMin}–{hrsMax} hrs/wk saved
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 04: 24/7 AI RECEPTIONIST */}
      <div id="responses" className="sm:min-h-[70vh] flex items-center py-10 sm:py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-3xl bg-gradient-to-br from-[#EAF1FF] via-[#F7FAFF] to-[#DCE8FF] p-8 sm:p-12 flex flex-col items-center justify-center min-h-[340px] relative">
              <div className="inline-flex p-1 rounded-full bg-white/85 backdrop-blur border border-[#0B1E4B]/8 mb-8 shadow-xs">
                <button
                  type="button"
                  onClick={() => setLeadChannel("web")}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition whitespace-nowrap ${
                    leadChannel === "web"
                      ? "bg-white text-[#0B1E4B] shadow-sm"
                      : "text-[#0B1E4B]/60"
                  }`}
                >
                  Website enquiry
                </button>
                <button
                  type="button"
                  onClick={() => setLeadChannel("missed")}
                  className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold cursor-pointer transition whitespace-nowrap ${
                    leadChannel === "missed"
                      ? "bg-white text-[#0B1E4B] shadow-sm"
                      : "text-[#0B1E4B]/60"
                  }`}
                >
                  Missed call
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={leadChannel}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="w-full max-w-sm space-y-3"
                >
                  <motion.div
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="bg-white rounded-2xl p-4 shadow-lg border border-[#0B1E4B]/8 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#EAF1FF] text-[#4785FF] flex items-center justify-center shrink-0">
                        <Bell className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-sm font-bold text-[#0B1E4B]">
                          New lead captured
                        </div>
                        <div className="text-xs text-[#0B1E4B]/65">
                          {leadChannel === "web"
                            ? "Website form · Synced to CRM"
                            : "Missed call · SMS sent in <60s"}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#0B1E4B]/45">Now</span>
                  </motion.div>

                  <div className="flex justify-end">
                    <div className="px-4 py-2.5 rounded-2xl rounded-br-sm bg-[#0B1E4B] text-white text-xs shadow-md flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.15s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.3s]" />
                      <span className="ml-1.5 text-[11px] text-[#EAF1FF]">
                        Call booked · Synced to CRM
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1E4B]/70">
              <Bell className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>24/7 AI receptionist</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              Reply in 60 seconds,{" "}
              <span className="text-[#4785FF]">book into your calendar.</span>
            </h2>
            <p className="text-[#0B1E4B]/75 leading-relaxed">
              Every call, chat, and web form gets answered 24/7, qualified
              against your rules, booked directly into your calendar, and logged
              in your CRM.
            </p>
          </div>
        </div>
      </div>

      {/* 05: BRANDED PROPOSAL & DEPOSIT BUILDER (WITH ORBITING RINGS & 3D TILT) */}
      <div
        id="quotes"
        className="relative min-h-[76vh] flex items-center py-16 px-4 sm:px-8 bg-[#0B1E4B] text-white overflow-hidden"
      >
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute right-[-120px] top-1/2 -translate-y-1/2 w-[780px] h-[780px] rounded-full border border-dashed border-white/[0.08]"
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute right-[-20px] top-1/2 -translate-y-1/2 w-[560px] h-[560px] rounded-full border border-white/[0.07]"
        />

        <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAF1FF]/75">
              <FileText className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Interactive blueprint builder</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Scope once.{" "}
              <span className="text-[#4785FF]">Approve &amp; onboard fast.</span>
            </h2>
            <p className="text-[#EAF1FF]/80 leading-relaxed">
              Send an interactive system blueprint with optional add-on modules.
              Clients review deliverables on their phone and approve kick-off in
              one tap.
            </p>
            <a
              href="#results"
              className="inline-flex items-baseline gap-2 text-sm text-[#EAF1FF]/85 hover:text-white transition"
            >
              <strong className="text-2xl font-bold text-white">100%</strong>
              <span className="underline underline-offset-4">
                Client-owned code, CRM &amp; blueprints
              </span>
            </a>
          </div>

          <div
            className="lg:col-span-7 flex flex-col items-center"
            style={{ perspective: 1200 }}
          >
            <div className="inline-flex p-1 rounded-full bg-white/10 border border-white/15 mb-5">
              <button
                type="button"
                onClick={() => setPlanView("builder")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                  planView === "builder"
                    ? "bg-white text-[#0B1E4B]"
                    : "text-white/75"
                }`}
              >
                Architect view
              </button>
              <button
                type="button"
                onClick={() => setPlanView("customer")}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                  planView === "customer"
                    ? "bg-white text-[#0B1E4B]"
                    : "text-white/75"
                }`}
              >
                Client view
              </button>
            </div>

            <motion.div
              whileHover={{ rotateY: -3, rotateX: 3, y: -6 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="bg-white text-[#0B1E4B] rounded-3xl p-5 sm:p-7 shadow-2xl w-full max-w-md"
            >
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="font-bold text-[#0B1E4B]">
                  {planView === "builder" ? "Aigentryx Architect" : "Aigentryx Spec"}
                </span>
                <span className="text-[#0B1E4B]/50">Blueprint #1048</span>
              </div>

              <div className="h-24 sm:h-28 rounded-2xl bg-gradient-to-r from-[#0B1E4B] via-[#1C3D8F] to-[#4785FF] p-4 flex items-end justify-between gap-2 text-white mb-4">
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#EAF1FF]/75">
                    {planView === "builder" ? "Architect Builder" : "Client Blueprint"}
                  </div>
                  <div className="font-bold text-sm sm:text-base">
                    Custom CRM &amp; AI System
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-semibold whitespace-nowrap shrink-0">
                  Scoped SLA
                </span>
              </div>

              {planView === "builder" ? (
                <div className="space-y-2.5 mb-5">
                  <div className="p-3 rounded-2xl bg-[#F7F7F4] border border-[#0B1E4B]/10 flex items-center justify-between text-xs">
                    <span className="font-semibold">Custom CRM + Calendar</span>
                    <span className="font-bold text-[#0B1E4B]/70">Core</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-[#F7F7F4] border border-[#0B1E4B]/10 flex items-center justify-between text-xs">
                    <span className="font-semibold">24/7 AI Receptionist</span>
                    <span className="font-bold text-[#0B1E4B]/70">Core</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIncludeAddon(!includeAddon)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between text-xs cursor-pointer transition ${
                      includeAddon
                        ? "border-[#4785FF] bg-[#EAF1FF]/70"
                        : "border-[#0B1E4B]/12"
                    }`}
                  >
                    <span className="font-semibold text-[#4785FF]">
                      + Custom API / MCP Sync
                    </span>
                    <span className="font-bold">
                      {includeAddon ? "Included ✓" : "Add module"}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  <button
                    type="button"
                    onClick={() => setIncludeAddon(false)}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition ${
                      !includeAddon
                        ? "border-[#4785FF] bg-[#EAF1FF]/60"
                        : "border-[#0B1E4B]/12"
                    }`}
                  >
                    <div className="text-[11px] text-[#0B1E4B]/60">Core build</div>
                    <div className="text-base font-bold">CRM + AI</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIncludeAddon(true)}
                    className={`p-3.5 rounded-2xl border text-left cursor-pointer transition ${
                      includeAddon
                        ? "border-[#4785FF] bg-[#EAF1FF]/60"
                        : "border-[#0B1E4B]/12"
                    }`}
                  >
                    <div className="text-[11px] text-[#4785FF] font-semibold">
                      Full Stack
                    </div>
                    <div className="text-base font-bold">+ API Sync ✓</div>
                  </button>
                </div>
              )}

              <div className="flex items-center justify-between text-sm mb-4">
                <span className="text-[#0B1E4B]/65">
                  {planView === "builder" ? "Draft scope" : "Approved scope"}
                </span>
                <span className="text-lg sm:text-xl font-bold tabular-nums">
                  {moduleCount} modules
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  planView === "builder"
                    ? setPlanView("customer")
                    : setPlanAccepted(!planAccepted)
                }
                className="w-full min-h-[44px] py-3 rounded-xl bg-[#0B1E4B] hover:bg-[#4785FF] text-white text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
              >
                {planView === "builder" ? (
                  "Preview client approval view →"
                ) : planAccepted ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" /> Reopen blueprint
                  </>
                ) : (
                  "Approve & kick off Phase 1"
                )}
              </button>
              <div className="text-center text-[11px] text-[#0B1E4B]/55 mt-2.5">
                {planView === "builder"
                  ? "Configure modules, then send to client"
                  : planAccepted
                    ? "Approved · Sandbox environment provisioned"
                    : "Awaiting client sign-off"}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* 06: FOLLOW-UPS */}
      <div id="follow-ups" className="sm:min-h-[70vh] flex items-center py-10 sm:py-16 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-3xl bg-white border border-[#0B1E4B]/10 p-6 sm:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <span className="text-xs font-semibold text-[#0B1E4B]/60">
                  Automated follow-up state
                </span>
                <div className="inline-flex p-1 rounded-full bg-[#F7F7F4] border border-[#0B1E4B]/10 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setFollowUpStatus("open")}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      followUpStatus === "open"
                        ? "bg-[#4785FF] text-white"
                        : "text-[#0B1E4B]/70"
                    }`}
                  >
                    Open lead
                  </button>
                  <button
                    type="button"
                    onClick={() => setFollowUpStatus("booked")}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold cursor-pointer whitespace-nowrap ${
                      followUpStatus === "booked"
                        ? "bg-[#0B1E4B] text-white"
                        : "text-[#0B1E4B]/70"
                    }`}
                  >
                    Booked
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#F7F7F4]">
                  <Send className="w-4 h-4 text-[#4785FF] mt-0.5 shrink-0" />
                  <div className="text-xs sm:text-sm">
                    <strong className="text-[#0B1E4B]">Day 0 · &lt;60s</strong>
                    <p className="text-[#0B1E4B]/70">
                      AI assistant shares live calendar slots &amp; logs in CRM.
                    </p>
                  </div>
                </div>
                <div
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border transition ${
                    followUpStatus === "open"
                      ? "bg-[#EAF1FF]/70 border-[#4785FF]/30"
                      : "bg-[#F7F7F4] border-transparent opacity-55"
                  }`}
                >
                  <CalendarCheck className="w-4 h-4 text-[#4785FF] mt-0.5 shrink-0" />
                  <div className="text-xs sm:text-sm">
                    <strong className="text-[#0B1E4B]">
                      Day 2 ·{" "}
                      {followUpStatus === "open"
                        ? "Two-way SMS check-in sent"
                        : "Paused automatically"}
                    </strong>
                    <p className="text-[#0B1E4B]/70">
                      {followUpStatus === "open"
                        ? "“Hi Alex, happy to share a quick loom or grab a 15-min slot this week if helpful.”"
                        : "Prospect booked Thursday 2:00 PM. Reminders stopped."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1E4B]/70">
              <CalendarCheck className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Automatic follow-ups</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
              Every lead followed up until they book.
            </h2>
            <p className="text-[#0B1E4B]/75 leading-relaxed">
              Two-way SMS and email sequences follow up automatically and pause
              the instant a prospect books or a team member steps in.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
