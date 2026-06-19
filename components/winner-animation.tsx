"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Trophy, Handshake } from "lucide-react";

import type { Prediction, Team } from "@/lib/types";

interface WinnerAnimationProps {
  pick: Prediction | null;
  teamA: Team;
  teamB: Team;
}

/**
 * Celebration banner that animates in when a prediction is locked.
 * Communicates the "hero" outcome without childish confetti spam.
 */
export function WinnerAnimation({ pick, teamA, teamB }: WinnerAnimationProps) {
  const label =
    pick === "A"
      ? `${teamA.name} to win`
      : pick === "B"
        ? `${teamB.name} to win`
        : pick === "DRAW"
          ? "Honours even — a draw"
          : null;

  return (
    <AnimatePresence mode="wait">
      {label && (
        <motion.div
          key={pick}
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="relative flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-200"
        >
          {/* shimmer sweep */}
          <span className="pointer-events-none absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          {pick === "DRAW" ? (
            <Handshake className="h-4 w-4" />
          ) : (
            <motion.span
              animate={{ rotate: [0, -12, 12, 0] }}
              transition={{ duration: 1.6, repeat: Infinity }}
            >
              <Trophy className="h-4 w-4 text-lime-300" />
            </motion.span>
          )}
          {label}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
