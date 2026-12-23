import React from "react";

interface BrandMarkProps {
  variant?: "primary" | "all-white" | "deep-on-light" | "mark-only";
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function HexMark({
  color = "#FFFFFF",
  className = "w-7 h-7",
}: {
  color?: string;
  className?: string;
}) {
  const isWhite =
    color.toLowerCase() === "#ffffff" || color.toLowerCase() === "white";

  return (
    <img
      src={isWhite ? "/logo-white.png" : "/logo-navy.png"}
      alt=""
      aria-hidden="true"
      className={`${className} object-contain select-none`}
    />
  );
}

export function BrandLockup({
  variant = "deep-on-light",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const markColor =
    variant === "all-white" || variant === "primary" ? "#FFFFFF" : "#0B1E4B";
  const textColor =
    variant === "all-white"
      ? "text-white"
      : variant === "primary"
        ? "text-[#4785FF]"
        : variant === "deep-on-light"
          ? "text-[#0B1E4B]"
          : "text-[#0B1E4B]";

  const accentColor =
    variant === "all-white" ? "text-white" : "text-[#4785FF]";

  const sizeMap = {
    sm: { icon: "w-6 h-6", text: "text-sm tracking-[0.04em]" },
    md: { icon: "w-7 h-7", text: "text-base tracking-[0.04em]" },
    lg: { icon: "w-9 h-9", text: "text-xl tracking-[0.04em]" },
  }[size];

  if (variant === "mark-only") {
    return <HexMark color={markColor} className={sizeMap.icon} />;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <HexMark color={markColor} className={sizeMap.icon} />
      <span className={`font-wordmark font-bold leading-none ${sizeMap.text} ${textColor}`}>
        AIGENTRYX<span className={accentColor}>.</span>
      </span>
    </span>
  );
}
