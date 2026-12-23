"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";

interface ConsentBannerProps {
  visible: boolean;
  onClose: (choice: "accepted" | "rejected") => void;
}

export function ConsentBanner({ visible, onClose }: ConsentBannerProps) {
  if (!visible) return null;

  return (
    <aside
      id="privacy-bar"
      role="complementary"
      aria-label="Analytics consent"
      className="fixed bottom-2 inset-x-2 sm:inset-x-auto sm:bottom-4 sm:left-4 sm:max-w-md z-40 rounded-2xl bg-white/95 backdrop-blur-md border border-[#0B1E4B]/12 shadow-[0_16px_40px_-10px_rgba(11,30,75,0.22)] p-3 sm:p-4"
    >
      <div className="flex flex-col sm:flex-col gap-2.5">
        <div className="flex items-start gap-2 text-xs text-[#0B1E4B]/80">
          <ShieldCheck className="w-4 h-4 text-[#4785FF] shrink-0 mt-0.5" />
          <p className="leading-snug">
            <strong className="font-semibold text-[#0B1E4B]">
              Privacy-first analytics.
            </strong>{" "}
            Measure bookings only with consent.{" "}
            <a
              href="#questions"
              className="underline decoration-[#4785FF]/50 underline-offset-2 hover:text-[#4785FF] inline-block py-1"
            >
              Privacy policy
            </a>
          </p>
        </div>
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onClose("rejected")}
            className="min-h-[40px] px-3.5 py-2 rounded-full border border-[#0B1E4B]/15 text-xs font-medium text-[#0B1E4B] hover:bg-[#EAF1FF]/60 transition cursor-pointer"
          >
            Essential only
          </button>
          <button
            type="button"
            onClick={() => onClose("accepted")}
            className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#0B1E4B] text-white text-xs font-medium hover:bg-[#4785FF] transition cursor-pointer"
          >
            Allow analytics
          </button>
        </div>
      </div>
    </aside>
  );
}
