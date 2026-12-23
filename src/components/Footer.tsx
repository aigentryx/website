"use client";

import React from "react";
import { BrandLockup, HexMark } from "./BrandMark";

interface FooterProps {
  onOpenConsent: () => void;
}

export function Footer({ onOpenConsent }: FooterProps) {
  const tickerItems = Array.from({ length: 8 });

  return (
    <footer
      id="footer-sentinel"
      className="lg:sticky lg:bottom-0 z-0 bg-[#0A0E17] text-white pt-16 sm:pt-20 pb-8 overflow-hidden"
    >
      {/* Top Split Grid */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
        <div className="md:col-span-6 space-y-4">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
            Which services would{" "}
            <span className="text-[#4785FF]">you like more bookings for?</span>
          </h2>
          <p className="text-sm text-[#EAF1FF]/70 max-w-md">
            Tell us on a free call. We&apos;ll look at how prospects find your
            business today and where you&apos;re losing enquiries.
          </p>
          <div className="pt-2">
            <a
              href="#book"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-[#0B1E4B] hover:bg-[#4785FF] hover:text-white text-sm font-bold transition"
            >
              Book a consultation
            </a>
          </div>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm text-[#EAF1FF]/75">
          <div><a href="#website" className="hover:text-white transition">Website</a></div>
          <div><a href="#search" className="hover:text-white transition">Local search</a></div>
          <div><a href="#estimator" className="hover:text-white transition">Scope estimator</a></div>
          <div><a href="#responses" className="hover:text-white transition">Lead response</a></div>
          <div><a href="#quotes" className="hover:text-white transition">Online proposals</a></div>
          <div><a href="#follow-ups" className="hover:text-white transition">Follow-ups</a></div>
        </div>

        <div className="md:col-span-3 space-y-2.5 text-sm text-[#EAF1FF]/75">
          <div><a href="#included" className="hover:text-white transition">What&apos;s included</a></div>
          <div><a href="#aftercare" className="hover:text-white transition">After launch</a></div>
          <div><a href="#outcome" className="hover:text-white transition">The Outcome</a></div>
          <div><a href="#results" className="hover:text-white transition">Client results</a></div>
          <div><a href="#launch" className="hover:text-white transition">How we build</a></div>
          <div><a href="#guarantees" className="hover:text-white transition">Guarantees</a></div>
          <div><a href="#questions" className="hover:text-white transition">FAQ</a></div>
        </div>
      </div>

      {/* Giant Arcline-style Mixed-Case Marquee Ticker */}
      <div className="py-4 my-2 overflow-hidden">
        <div className="animate-marquee items-center gap-10">
          {tickerItems.map((_, idx) => (
            <a
              key={idx}
              href="#book"
              className="inline-flex items-center gap-10 group shrink-0"
            >
              <span className="text-6xl sm:text-8xl font-semibold tracking-[-0.04em] text-white group-hover:text-[#4785FF] transition">
                Let&apos;s talk
              </span>
              <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-[#4785FF] via-[#7BA9FF] to-[#EAF1FF] flex items-center justify-center shadow-lg">
                <HexMark color="#0B1E4B" className="w-9 h-9" />
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Bottom Utility Bar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EAF1FF]/60">
        <a href="#top" aria-label="Aigentryx top">
          <BrandLockup variant="all-white" size="sm" />
        </a>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-5">
          <a href="#questions" className="min-h-[40px] inline-flex items-center px-2 hover:text-white transition">
            Privacy policy
          </a>
          <a href="#guarantees" className="min-h-[40px] inline-flex items-center px-2 hover:text-white transition">
            Guarantee terms
          </a>
          <button
            type="button"
            onClick={onOpenConsent}
            className="min-h-[40px] inline-flex items-center px-2 hover:text-white transition cursor-pointer"
          >
            Analytics preferences
          </button>
          <a href="#top" className="min-h-[40px] inline-flex items-center px-2 hover:text-white transition">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
