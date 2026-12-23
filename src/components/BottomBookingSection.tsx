"use client";

import React from "react";
import { BookingFunnel } from "./BookingFunnel";

export function BottomBookingSection() {
  return (
    <section
      id="book"
      className="relative z-10 fit-mesh min-h-[85vh] py-24 px-4 sm:px-8 flex flex-col items-center justify-center rounded-b-[32px] shadow-[0_30px_70px_rgba(10,14,23,0.45)]"
    >
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
        <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#0B1E4B]">
          Ready to automate your{" "}
          <span className="text-[#4785FF]">CRM and bookings?</span>
        </h2>
        <p className="text-sm sm:text-base text-[#0B1E4B]/75 max-w-xl mx-auto">
          Book a zero-obligation 30-minute AI Stack Audit. We&apos;ll map your
          live workflow bottlenecks and give you an exact fixed-cost roadmap.
        </p>
      </div>

      <BookingFunnel idPrefix="bottom" />
    </section>
  );
}
