"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * AURELIA logo concept: an arched doorway (the brand's signature shape)
 * framing a serif "A" with a small four-point star — the door to the night.
 * Replace this SVG with the final logo artwork.
 */
export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  const Arch = animated ? motion.path : "path";
  return (
    <svg viewBox="0 0 40 48" className={cn("h-9 w-auto", className)} aria-hidden>
      <defs>
        <linearGradient id="aurelia-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1e2b8" />
          <stop offset="0.55" stopColor="#c8a45d" />
          <stop offset="1" stopColor="#9c7a3c" />
        </linearGradient>
      </defs>
      <Arch
        d="M3 46V20a17 17 0 0 1 34 0v26"
        fill="none"
        stroke="url(#aurelia-gold)"
        strokeWidth="1.4"
        {...(animated
          ? {
              initial: { pathLength: 0, opacity: 0 },
              animate: { pathLength: 1, opacity: 1 },
              transition: { duration: 2, ease: [0.22, 1, 0.36, 1] as const },
            }
          : {})}
      />
      <path d="M7 46V21a13 13 0 0 1 26 0v25" fill="none" stroke="url(#aurelia-gold)" strokeWidth="0.6" opacity="0.6" />
      <text
        x="20"
        y="40"
        textAnchor="middle"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontSize="22"
        fontWeight="500"
        fill="url(#aurelia-gold)"
      >
        A
      </text>
      <path d="M20 9l1 2.6 2.6 1-2.6 1L20 16l-1-2.4-2.6-1 2.6-1z" fill="#f1e2b8" />
    </svg>
  );
}

export function Logo({ className, withMark = true }: { className?: string; withMark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      {withMark && <LogoMark />}
      <span className="font-display text-2xl font-medium tracking-[0.34em]">AURELIA</span>
    </span>
  );
}

/** Large animated wordmark used in the home hero. */
export function AnimatedWordmark({ className }: { className?: string }) {
  const letters = "AURELIA".split("");
  return (
    <span className={cn("inline-flex flex-col items-center gap-4", className)} aria-label="AURELIA">
      <LogoMark animated className="h-14" />
      <span aria-hidden className="flex font-display text-xl font-medium tracking-[0.5em] sm:text-2xl">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1, delay: 0.4 + i * 0.09, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {l}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
