"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Zap, CalendarCheck } from "lucide-react";
import { BookingFunnel } from "./BookingFunnel";
import { CLIENT_RAIL } from "@/data/aigentryx";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#F7F7F4]">
      <div className="hero-mesh relative pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-8 overflow-hidden">
        {/* Animated Sweeping 3D Gradient Ribbon */}
        <motion.svg
          viewBox="0 0 1440 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          animate={{ y: [0, -14, 0], scale: [1, 1.02, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        >
          <defs>
            <linearGradient id="ribbonMain" x1="35%" y1="0%" x2="95%" y2="100%">
              <stop offset="0%" stopColor="#EAF1FF" stopOpacity="0.95" />
              <stop offset="42%" stopColor="#4785FF" stopOpacity="0.72" />
              <stop offset="78%" stopColor="#0B1E4B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#4785FF" stopOpacity="0.65" />
            </linearGradient>
            <linearGradient id="ribbonHighlight" x1="60%" y1="10%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#EAF1FF" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#4785FF" stopOpacity="0.25" />
            </linearGradient>
            <filter id="ribbonBlur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="16" />
            </filter>
          </defs>
          <path
            d="M420 -80 C680 140, 1280 260, 1340 520 C1380 690, 960 760, 620 820 L1520 820 L1520 -80 Z"
            fill="url(#ribbonMain)"
            filter="url(#ribbonBlur)"
          />
          <path
            d="M590 -60 C790 120, 1240 240, 1290 470 C1330 640, 980 710, 740 780"
            stroke="url(#ribbonHighlight)"
            strokeWidth="84"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </motion.svg>

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#0B1E4B]">
              Custom AI systems and CRMs that{" "}
              <span className="text-[#4785FF]">
                book more calls automatically
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#0B1E4B]/80 leading-relaxed max-w-xl">
              Whether you need a{" "}
              <a
                href="#results"
                className="font-semibold text-[#0B1E4B] underline decoration-[#4785FF] decoration-2 underline-offset-4 hover:text-[#4785FF] transition"
              >
                custom CRM built from scratch
              </a>{" "}
              or AI agents wired into your existing tools, we build the entire
              lead capture, qualification, and{" "}
              <a
                href="#quotes"
                className="font-semibold text-[#0B1E4B] underline decoration-[#4785FF] decoration-2 underline-offset-4 hover:text-[#4785FF] transition"
              >
                booking system
              </a>{" "}
              for you.
            </p>

            <a
              href="#guarantees"
              className="flex items-start gap-2.5 text-sm text-[#0B1E4B]/75 hover:text-[#0B1E4B] transition max-w-lg group"
            >
              <CheckCircle2 className="w-4 h-4 text-[#4785FF] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[#0B1E4B]">
                  100% yours: your code, your CRM, your data
                </strong>{" "}
                with a fixed-price written quote before anything is built.{" "}
                <span className="underline underline-offset-2 group-hover:text-[#4785FF]">
                  See guarantees
                </span>
              </span>
            </a>

            <div className="flex flex-wrap items-center gap-5 pt-1">
              <a
                href="#included"
                className="px-5 py-3 rounded-xl border border-[#0B1E4B]/18 bg-white/85 hover:bg-[#0B1E4B] hover:text-white text-sm font-semibold text-[#0B1E4B] transition shadow-xs"
              >
                See what&apos;s included
              </a>
              <a
                href="#launch"
                className="text-xs sm:text-sm text-[#0B1E4B]/70 hover:text-[#0B1E4B] transition"
              >
                <strong className="block text-[#0B1E4B] font-semibold">
                  Scoped to your stack
                </strong>
                sandbox-tested before launch
              </a>
            </div>
          </motion.div>

          {/* Right Column: 3D-Lifted Funnel + Floating Live Event Pills */}
          <motion.div
            initial={{ opacity: 0, y: 24, rotateX: 4 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
            style={{ perspective: 1200 }}
            className="lg:col-span-6 relative"
          >
            {/* Floating Pill Top-Left */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white/95 backdrop-blur border border-[#0B1E4B]/10 shadow-lg absolute -top-5 -left-3 z-20 text-xs font-semibold text-[#0B1E4B]"
            >
              <Zap className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Reply sent in 18s</span>
            </motion.div>

            {/* Floating Pill Bottom-Right */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                duration: 4.8,
                delay: 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0B1E4B] text-white shadow-xl absolute -bottom-4 -right-2 z-20 text-xs font-semibold"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-[#4785FF]" />
              <span>Call booked · Synced to CRM</span>
            </motion.div>

            <BookingFunnel idPrefix="hero" compact />
          </motion.div>
        </div>
      </div>

      {/* Infinite Animated Marquee Rail */}
      <div className="relative w-full bg-white border-t border-[#0B1E4B]/10 py-5 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />
        <div className="animate-marquee items-center gap-6 sm:gap-10">
          {[...CLIENT_RAIL, ...CLIENT_RAIL, ...CLIENT_RAIL].map((item, idx) => (
            <a
              key={`${item.id}-${idx}`}
              href="#results"
              className="group flex flex-col justify-center px-4 py-1.5 rounded-2xl hover:bg-[#EAF1FF]/55 transition shrink-0 min-w-[190px]"
            >
              <span className="text-sm font-bold text-[#0B1E4B] group-hover:text-[#4785FF] transition whitespace-nowrap">
                {item.name}
              </span>
              <span className="text-xs text-[#0B1E4B]/60 mt-0.5 whitespace-nowrap">
                {item.metric}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
