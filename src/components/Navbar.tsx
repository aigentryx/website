"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  Globe,
  Cpu,
  SlidersHorizontal,
  MessageSquareText,
  FileCheck2,
  Repeat,
  Layers,
  Sparkles,
  TrendingUp,
  Rocket,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { BrandLockup } from "./BrandMark";

const BUILD_LINKS = [
  { label: "Conversion website", href: "#website", icon: Globe },
  { label: "Stack-native AI & MCP", href: "#search", icon: Cpu },
  { label: "Scope estimator", href: "#estimator", icon: SlidersHorizontal },
  { label: "60s AI receptionist", href: "#responses", icon: MessageSquareText },
  { label: "Online proposals", href: "#quotes", icon: FileCheck2 },
  { label: "Auto follow-ups", href: "#follow-ups", icon: Repeat },
];

const WORK_LINKS = [
  { label: "What's included", href: "#included", icon: Layers },
  { label: "24/7 monitoring", href: "#aftercare", icon: Sparkles },
  { label: "The Outcome & ROI", href: "#outcome", icon: TrendingUp },
  { label: "How we build", href: "#launch", icon: Rocket },
  { label: "Our guarantees", href: "#guarantees", icon: ShieldCheck },
];

export function Navbar() {
  const [openMenu, setOpenMenu] = useState<"build" | "work" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDarkSurface, setIsDarkSurface] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const darkIds = ["quotes", "aftercare", "footer-sentinel"];
      const navY = 48;
      let overDark = false;
      for (const id of darkIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= navY && rect.bottom >= navY) {
          overDark = true;
          break;
        }
      }
      setIsDarkSurface(overDark);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      ref={navRef}
      role="banner"
      className="fixed top-2.5 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none"
    >
      <div className="max-w-5xl mx-auto pointer-events-auto relative">
        <div
          className={`flex items-center justify-between gap-2 px-4 sm:px-5 py-2 rounded-full transition-colors duration-300 backdrop-blur-md border shadow-[0_10px_35px_-10px_rgba(11,30,75,0.18)] ${
            isDarkSurface
              ? "bg-[#0B1E4B]/92 border-white/15 text-white"
              : "bg-white/94 border-[#0B1E4B]/10 text-[#0B1E4B]"
          }`}
        >
          <a
            href="#top"
            onClick={closeAll}
            aria-label="Aigentryx home"
            className="shrink-0 whitespace-nowrap"
          >
            <BrandLockup
              variant={isDarkSurface ? "primary" : "deep-on-light"}
              size="sm"
            />
          </a>

          {/* Desktop Links — whitespace-nowrap prevents 2-line wrapping */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1 text-xs lg:text-sm font-medium whitespace-nowrap"
          >
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "build" ? null : "build")}
              aria-expanded={openMenu === "build"}
              className={`px-3 py-1.5 rounded-full inline-flex items-center gap-1 transition cursor-pointer whitespace-nowrap ${
                openMenu === "build"
                  ? isDarkSurface
                    ? "bg-white/15"
                    : "bg-[#EAF1FF]"
                  : isDarkSurface
                    ? "hover:bg-white/10"
                    : "hover:bg-[#EAF1FF]/60"
              }`}
            >
              What we build
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === "build" ? "rotate-180" : ""
                }`}
              />
            </button>

            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "work" ? null : "work")}
              aria-expanded={openMenu === "work"}
              className={`px-3 py-1.5 rounded-full inline-flex items-center gap-1 transition cursor-pointer whitespace-nowrap ${
                openMenu === "work"
                  ? isDarkSurface
                    ? "bg-white/15"
                    : "bg-[#EAF1FF]"
                  : isDarkSurface
                    ? "hover:bg-white/10"
                    : "hover:bg-[#EAF1FF]/60"
              }`}
            >
              How it works
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  openMenu === "work" ? "rotate-180" : ""
                }`}
              />
            </button>

            <a
              href="#results"
              onClick={closeAll}
              className={`px-3 py-1.5 rounded-full transition whitespace-nowrap ${
                isDarkSurface ? "hover:bg-white/10" : "hover:bg-[#EAF1FF]/60"
              }`}
            >
              Results
            </a>

            <a
              href="#questions"
              onClick={closeAll}
              className={`px-3 py-1.5 rounded-full transition whitespace-nowrap ${
                isDarkSurface ? "hover:bg-white/10" : "hover:bg-[#EAF1FF]/60"
              }`}
            >
              FAQ
            </a>
          </nav>

          {/* Desktop CTA & Mobile Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#book"
              onClick={closeAll}
              className={`hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs lg:text-sm font-semibold transition whitespace-nowrap ${
                isDarkSurface
                  ? "bg-[#4785FF] text-white hover:bg-white hover:text-[#0B1E4B]"
                  : "bg-[#0B1E4B] text-white hover:bg-[#4785FF]"
              }`}
            >
              Book Strategy Call
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className={`md:hidden w-11 h-11 flex items-center justify-center rounded-full transition cursor-pointer ${
                isDarkSurface ? "hover:bg-white/10" : "hover:bg-[#EAF1FF]"
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Split Mega-Menu */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="hidden md:grid grid-cols-12 gap-4 mt-3 p-4 rounded-3xl bg-white border border-[#0B1E4B]/10 shadow-[0_24px_60px_-15px_rgba(11,30,75,0.22)] text-[#0B1E4B]"
            >
              <div className="col-span-7 grid grid-cols-2 gap-1.5">
                {(openMenu === "build" ? BUILD_LINKS : WORK_LINKS).map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#EAF1FF]/70 transition group"
                    >
                      <span className="w-9 h-9 rounded-xl bg-[#EAF1FF] text-[#4785FF] flex items-center justify-center shrink-0 group-hover:bg-[#4785FF] group-hover:text-white transition">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-sm font-semibold">{item.label}</span>
                    </a>
                  );
                })}
              </div>

              <a
                href="#results"
                onClick={closeAll}
                className="col-span-5 rounded-2xl bg-gradient-to-br from-[#0B1E4B] via-[#132E6E] to-[#4785FF]/85 p-5 text-white flex flex-col justify-between group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#EAF1FF]/80">
                    System Blueprint
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#EAF1FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </div>
                <div className="my-3">
                  <div className="text-3xl font-bold tracking-tight">100%</div>
                  <div className="text-sm text-[#EAF1FF]/90 font-medium">
                    Client-owned custom CRMs &amp; AI
                  </div>
                </div>
                <div className="text-xs text-[#EAF1FF]/75">
                  Explore 6 system blueprints →
                </div>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-3 p-5 rounded-3xl bg-white border border-[#0B1E4B]/10 shadow-2xl text-[#0B1E4B] max-h-[80vh] overflow-y-auto"
            >
              <div className="space-y-4">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#4785FF] mb-2">
                    What we build
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {BUILD_LINKS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="px-3.5 py-2.5 min-h-[44px] flex items-center rounded-xl bg-[#F7F7F4] text-xs font-semibold"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#4785FF] mb-2">
                    How it works
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {WORK_LINKS.map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={closeAll}
                        className="px-3.5 py-2.5 min-h-[44px] flex items-center rounded-xl bg-[#F7F7F4] text-xs font-semibold"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-[#0B1E4B]/10">
                  <a
                    href="#results"
                    onClick={closeAll}
                    className="flex-1 min-h-[44px] flex items-center justify-center rounded-full border border-[#0B1E4B]/15 text-xs font-semibold"
                  >
                    Results
                  </a>
                  <a
                    href="#questions"
                    onClick={closeAll}
                    className="flex-1 min-h-[44px] flex items-center justify-center rounded-full border border-[#0B1E4B]/15 text-xs font-semibold"
                  >
                    FAQ
                  </a>
                </div>

                <a
                  href="#book"
                  onClick={closeAll}
                  className="block w-full text-center py-3 rounded-full bg-[#4785FF] text-white text-sm font-semibold"
                >
                  Book Strategy Call
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
