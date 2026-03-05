"use client";

import { motion } from "framer-motion";
import React from "react";

// ── Reusable glass-effect card wrapper ──────────────────────
interface CardProps {
  children: React.ReactNode;
  className?: string;
  /** Apply dark glass variant instead of light */
  dark?: boolean;
  /** Disable default hover-lift animation */
  noHover?: boolean;
}

export default function Card({
  children,
  className = "",
  dark = false,
  noHover = false,
}: CardProps) {
  return (
    <motion.div
      whileHover={noHover ? {} : { y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={`
        rounded-2xl p-6
        ${dark ? "glass-dark text-cream" : "glass"}
        shadow-[0_8px_30px_rgba(0,0,0,0.08)]
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
