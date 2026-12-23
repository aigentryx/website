"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ShieldAlert, UserCheck, TrendingUp, Cpu } from "lucide-react";
import { AFTERCARE_CARDS } from "@/data/aigentryx";

const ICONS = [ShieldAlert, UserCheck, TrendingUp, Cpu];
const ROTATIONS = [-6, -2, 2, 6];

export function Aftercare3DCards() {
  const [openId, setOpenId] = useState<string | null>("human-approvals");

  return (
    <section
      id="aftercare"
      className="py-24 sm:py-32 px-4 sm:px-8 bg-[#0B1E4B] text-white overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-5xl font-bold leading-tight">
              24/7 error alerts.{" "}
              <span className="text-[#4785FF]">Monthly optimization.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#EAF1FF]/80 leading-relaxed">
              Once your agents go live, we monitor every webhook around the
              clock, keep human approvals in place, and tune conversion every
              month.
            </p>
          </div>
        </div>

        {/* True 3D Perspective Card Fan with Animated Icons & Rich Mini UI */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 items-stretch"
          style={{ perspective: 1200 }}
        >
          {AFTERCARE_CARDS.map((card, i) => {
            const Icon = ICONS[i];
            const isOpen = openId === card.id;
            const baseRotate = ROTATIONS[i];

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 24, rotateZ: baseRotate }}
                whileInView={{ opacity: 1, y: 0, rotateZ: isOpen ? 0 : baseRotate }}
                viewport={{ once: true, amount: 0.2 }}
                animate={{
                  rotateZ: isOpen ? 0 : baseRotate,
                  rotateY: isOpen ? 0 : i < 2 ? 6 : -6,
                  scale: isOpen ? 1.04 : 1,
                  y: isOpen ? -10 : 0,
                }}
                whileHover={{
                  rotateZ: 0,
                  rotateY: 0,
                  scale: 1.04,
                  y: -10,
                }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className={`relative rounded-3xl bg-gradient-to-br ${card.bg} text-[#0B1E4B] p-6 min-h-[320px] flex flex-col justify-between shadow-2xl cursor-pointer ${
                  isOpen ? "z-20" : "z-10"
                }`}
                onClick={() => setOpenId(isOpen ? null : card.id)}
              >
                <div className="flex items-start justify-between">
                  {/* Animated Floating Icon */}
                  <div className="relative">
                    <motion.div
                      animate={{
                        scale: [1, 1.18, 1],
                        opacity: [0.4, 0.1, 0.4],
                      }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                      className="absolute inset-0 rounded-2xl bg-[#4785FF]"
                    />
                    <motion.div
                      animate={
                        i === 3
                          ? { rotate: [0, 360] }
                          : { y: [0, -4, 0] }
                      }
                      transition={
                        i === 3
                          ? { duration: 10, repeat: Infinity, ease: "linear" }
                          : {
                              duration: 2.8,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: i * 0.3,
                            }
                      }
                      className="relative w-11 h-11 rounded-2xl bg-white text-[#4785FF] flex items-center justify-center shadow-sm"
                    >
                      <Icon className="w-5 h-5" />
                    </motion.div>
                  </div>

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-label={`Toggle details for ${card.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenId(isOpen ? null : card.id);
                    }}
                    className="w-8 h-8 rounded-full bg-white text-[#0B1E4B] flex items-center justify-center shadow hover:bg-[#4785FF] hover:text-white transition cursor-pointer"
                  >
                    {isOpen ? (
                      <X className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Rich Visual Mini-Widget Inside Each Card */}
                <div className="my-5">
                  {i === 0 && (
                    <div className="rounded-2xl bg-white/85 border border-[#0B1E4B]/8 p-3 flex items-center justify-between text-xs shadow-xs">
                      <span className="flex items-center gap-2 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Webhooks live
                      </span>
                      <span className="font-bold text-[#4785FF]">0 errors</span>
                    </div>
                  )}
                  {i === 1 && (
                    <div className="rounded-2xl bg-white/85 border border-[#0B1E4B]/8 p-3 flex items-center justify-between gap-2 text-[11px] shadow-xs">
                      <span className="font-semibold text-[#0B1E4B]/75">
                        Draft ready
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#4785FF] text-white font-bold">
                        Approve
                      </span>
                    </div>
                  )}
                  {i === 2 && (
                    <div className="rounded-2xl bg-white/85 border border-[#0B1E4B]/8 p-3 flex items-end gap-1.5 h-14 shadow-xs">
                      {[35, 52, 48, 72, 92].map((h, idx) => (
                        <motion.div
                          key={idx}
                          animate={{ height: [`${h * 0.7}%`, `${h}%`, `${h * 0.7}%`] }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            delay: idx * 0.2,
                          }}
                          className="flex-1 rounded-t-md bg-[#4785FF]/85"
                        />
                      ))}
                    </div>
                  )}
                  {i === 3 && (
                    <div className="rounded-2xl bg-white/85 border border-[#0B1E4B]/8 p-3 flex items-center justify-between text-xs shadow-xs">
                      <span className="font-semibold text-[#0B1E4B]/75">
                        Direct Slack
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#EAF1FF] text-[#4785FF] font-bold">
                        Active
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="text-xs font-semibold text-[#4785FF]">
                    {card.subtitle}
                  </p>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-xs sm:text-sm text-[#0B1E4B]/80 leading-relaxed pt-2 border-t border-[#0B1E4B]/10 overflow-hidden"
                      >
                        {card.description}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        <p className="text-center text-xs sm:text-sm text-[#EAF1FF]/65 mt-14 max-w-2xl mx-auto">
          We host and protect your site, support your team, and keep every
          booking automation running. When your offers or pricing change, we
          update your proposal templates too.
        </p>
      </div>
    </section>
  );
}
