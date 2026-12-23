"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Sparkles,
  Database,
  Workflow,
  Layers,
  ArrowRight,
  RotateCcw,
  Calendar,
} from "lucide-react";

const BUILD_OPTIONS = [
  {
    label: "Custom CRM from scratch",
    sub: "Tailored pipeline, portal & zero seat fees",
    icon: Database,
  },
  {
    label: "AI Agents & Booking",
    sub: "24/7 lead reply, qualification & calendar sync",
    icon: Workflow,
  },
  {
    label: "Both (Full Custom System)",
    sub: "End-to-end CRM, website & AI automation",
    icon: Layers,
  },
];

const DAYS = [
  { label: "Today", date: "Dec 23" },
  { label: "Tomorrow", date: "Dec 24" },
  { label: "Thu", date: "Dec 26" },
  { label: "Fri", date: "Dec 27" },
];

const TIMES = ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

interface BookingFunnelProps {
  idPrefix?: string;
  compact?: boolean;
}

export function BookingFunnel({
  idPrefix = "hero",
  compact = false,
}: BookingFunnelProps) {
  const [step, setStep] = useState(1);
  const [buildChoice, setBuildChoice] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [selectedDay, setSelectedDay] = useState(DAYS[0].label);
  const [selectedTime, setSelectedTime] = useState("4:30 PM");
  const [booked, setBooked] = useState(false);

  const progress = booked ? 100 : (step / 3) * 100;

  const reset = () => {
    setStep(1);
    setBooked(false);
  };

  return (
    <div
      className={`bg-white rounded-3xl border border-[#0B1E4B]/10 shadow-[0_24px_64px_-16px_rgba(11,30,75,0.16)] ${
        compact ? "p-6 sm:p-7" : "p-6 sm:p-8"
      } w-full max-w-[490px] mx-auto relative overflow-hidden`}
    >
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-[#4785FF] animate-pulse" />
          <span className="text-xs font-semibold text-[#0B1E4B]">
            Free architecture &amp; AI audit
          </span>
        </div>
        <span className="text-xs font-medium text-[#0B1E4B]/55 tabular-nums">
          {booked ? "Confirmed" : `Step ${step} of 3`}
        </span>
      </div>

      <div className="w-full h-1.5 bg-[#EAF1FF] rounded-full overflow-hidden mb-5">
        <motion.div
          className="h-full bg-[#4785FF] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      {step > 1 && !booked && (
        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-[#0B1E4B]/65">
          {buildChoice && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EAF1FF] text-[#0B1E4B] font-medium">
              <Sparkles className="w-3 h-3 text-[#4785FF]" />
              {buildChoice}
            </span>
          )}
          <button
            type="button"
            onClick={() => setStep(Math.max(1, step - 1))}
            className="underline underline-offset-2 text-[#4785FF] hover:text-[#0B1E4B] font-medium cursor-pointer py-2 px-2 -my-2"
          >
            Back
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {booked ? (
          <motion.div
            key="booked"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="py-3 text-left"
          >
            <div className="w-11 h-11 rounded-2xl bg-[#EAF1FF] text-[#4785FF] flex items-center justify-center mb-4">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#0B1E4B] mb-1.5">
              Strategy audit booked.
            </h3>
            <p className="text-sm text-[#0B1E4B]/70 mb-5">
              We&apos;ve reserved a 30-minute session for{" "}
              <strong className="text-[#0B1E4B]">{name || "your team"}</strong>{" "}
              and sent calendar details to{" "}
              <strong className="text-[#0B1E4B]">
                {email || "your inbox"}
              </strong>
              .
            </p>
            <div className="rounded-2xl bg-[#F7F7F4] border border-[#0B1E4B]/10 p-4 space-y-2 text-sm mb-5">
              <div className="flex items-center justify-between">
                <span className="text-[#0B1E4B]/60">Slot</span>
                <span className="font-semibold text-[#0B1E4B]">
                  {selectedDay} · {selectedTime}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#0B1E4B]/60">Scope</span>
                <span className="font-semibold text-[#0B1E4B]">
                  {buildChoice || "Custom AI & CRM"}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4785FF] hover:text-[#0B1E4B] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Book another slot
            </button>
          </motion.div>
        ) : step === 1 ? (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl sm:text-2xl font-bold text-[#0B1E4B] leading-snug mb-1.5">
              What are you looking to build?
            </h3>
            <p className="text-xs sm:text-sm text-[#0B1E4B]/65 mb-4">
              Takes 30 seconds. Ends with live calendar booking for your
              fixed-price blueprint.
            </p>
            <div className="space-y-2.5 mb-4">
              {BUILD_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => {
                      setBuildChoice(opt.label);
                      setStep(2);
                    }}
                    className="w-full p-3.5 rounded-2xl border border-[#0B1E4B]/12 hover:border-[#4785FF] hover:bg-[#EAF1FF]/45 text-left transition cursor-pointer group flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-[#EAF1FF] text-[#4785FF] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="font-semibold text-sm text-[#0B1E4B]">
                          {opt.label}
                        </div>
                        <div className="text-xs text-[#0B1E4B]/60">
                          {opt.sub}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0B1E4B]/35 group-hover:text-[#4785FF] group-hover:translate-x-0.5 transition shrink-0" />
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between text-xs text-[#0B1E4B]/60 pt-2 border-t border-[#0B1E4B]/8">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#4785FF]" />
                Next slot: <strong className="text-[#0B1E4B]">Today 4:30 PM</strong>
              </span>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-1 font-semibold text-[#4785FF] hover:underline cursor-pointer min-h-[40px] px-2 -my-2"
              >
                <Calendar className="w-3.5 h-3.5" />
                Pick time directly
              </button>
            </div>
          </motion.div>
        ) : step === 2 ? (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl font-bold text-[#0B1E4B] mb-1">
              Where should we send your blueprint?
            </h3>
            <p className="text-xs text-[#0B1E4B]/60 mb-4">
              Minimal fields. We&apos;ll review your site and workflow live on
              the call.
            </p>
            <div className="space-y-3 mb-4">
              <div>
                <label
                  htmlFor={`${idPrefix}-name`}
                  className="block text-xs font-semibold text-[#0B1E4B]/70 mb-1"
                >
                  Your name
                </label>
                <input
                  id={`${idPrefix}-name`}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#0B1E4B]/15 text-sm text-[#0B1E4B] focus:outline-none focus:border-[#4785FF]"
                />
              </div>
              <div>
                <label
                  htmlFor={`${idPrefix}-email`}
                  className="block text-xs font-semibold text-[#0B1E4B]/70 mb-1"
                >
                  Work email
                </label>
                <input
                  id={`${idPrefix}-email`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@company.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#0B1E4B]/15 text-sm text-[#0B1E4B] focus:outline-none focus:border-[#4785FF]"
                />
              </div>
              <div>
                <label
                  htmlFor={`${idPrefix}-website`}
                  className="block text-xs font-semibold text-[#0B1E4B]/70 mb-1"
                >
                  Website URL (optional)
                </label>
                <input
                  id={`${idPrefix}-website`}
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-[#0B1E4B]/15 text-sm text-[#0B1E4B] focus:outline-none focus:border-[#4785FF]"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="w-full py-3 rounded-full bg-[#4785FF] hover:bg-[#0B1E4B] text-white text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
            >
              Choose a call time
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-xl font-bold text-[#0B1E4B] mb-1">
              Reserve your 30-min audit slot
            </h3>
            <p className="text-xs text-[#0B1E4B]/60 mb-4">
              Live architecture walkthrough &amp; fixed-price proposal.
            </p>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {DAYS.map((d) => (
                <button
                  key={d.label}
                  type="button"
                  onClick={() => setSelectedDay(d.label)}
                  className={`py-2 px-2 rounded-xl border text-center transition cursor-pointer ${
                    selectedDay === d.label
                      ? "border-[#4785FF] bg-[#EAF1FF] text-[#0B1E4B]"
                      : "border-[#0B1E4B]/12 text-[#0B1E4B]/70 hover:border-[#4785FF]/50"
                  }`}
                >
                  <div className="text-[11px] font-bold">{d.label}</div>
                  <div className="text-[10px] opacity-70">{d.date}</div>
                </button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {TIMES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTime(t)}
                  className={`min-h-[44px] py-2.5 px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                    selectedTime === t
                      ? "border-[#4785FF] bg-[#4785FF] text-white"
                      : "border-[#0B1E4B]/12 text-[#0B1E4B] hover:border-[#4785FF]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setBooked(true)}
              className="w-full py-3 rounded-full bg-[#0B1E4B] hover:bg-[#4785FF] text-white text-sm font-semibold transition cursor-pointer flex items-center justify-center gap-2"
            >
              Confirm audit · {selectedDay}, {selectedTime}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
