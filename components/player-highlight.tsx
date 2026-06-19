"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Crown } from "lucide-react";

import type { Team } from "@/lib/types";
import { cn } from "@/lib/utils";

export type HighlightState = "winner" | "loser" | "draw" | "idle";

interface PlayerHighlightProps {
  team: Team;
  state?: HighlightState;
  align?: "left" | "right";
  className?: string;
}

/**
 * The "hero" of a match card: the featured star player.
 * Reacts to the prediction state with glow, scale and emphasis.
 */
export function PlayerHighlight({
  team,
  state = "idle",
  align = "left",
  className,
}: PlayerHighlightProps) {
  const isWinner = state === "winner";
  const isLoser = state === "loser";
  const isDraw = state === "draw";

  return (
    <motion.div
      className={cn("relative flex flex-col items-center", className)}
      animate={{
        scale: isWinner ? 1.06 : isLoser ? 0.92 : 1,
        opacity: isLoser ? 0.55 : 1,
        filter: isLoser ? "grayscale(0.7)" : "grayscale(0)",
      }}
      transition={{ type: "spring", stiffness: 220, damping: 20 }}
    >
      {/* glow halo */}
      <motion.div
        aria-hidden
        className={cn(
          "absolute -inset-2 rounded-full blur-2xl",
          isWinner
            ? "bg-emerald-400/50"
            : isDraw
              ? "bg-emerald-400/20"
              : "bg-emerald-400/0"
        )}
        animate={{
          opacity: isWinner ? [0.5, 0.9, 0.5] : isDraw ? [0.2, 0.4, 0.2] : 0,
          scale: isWinner ? [1, 1.12, 1] : 1,
        }}
        transition={{ duration: isWinner ? 2 : 3.5, repeat: Infinity }}
      />

      {/* floating player image */}
      <motion.div
        className="relative"
        animate={{ y: isWinner ? [0, -8, 0] : isDraw ? [0, -4, 0] : 0 }}
        transition={{
          duration: isWinner ? 2.4 : 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div
          className={cn(
            "relative h-28 w-28 overflow-hidden rounded-full border-2 bg-gradient-to-b ring-2 ring-offset-2 ring-offset-transparent transition-colors sm:h-32 sm:w-32",
            team.accent,
            isWinner
              ? "border-emerald-400 ring-emerald-400/60 shadow-glow-lg"
              : "border-white/15 ring-transparent"
          )}
        >
          <Image
            src={team.playerImage}
            alt={`${team.featuredPlayer} — ${team.name}`}
            fill
            sizes="128px"
            className="object-cover object-top"
          />
        </div>

        {isWinner && (
          <motion.div
            initial={{ scale: 0, rotate: -25, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 14 }}
            className={cn(
              "absolute -top-2 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-r from-emerald-400 to-lime-400 text-emerald-950 shadow-glow",
              align === "left" ? "-right-1" : "-left-1"
            )}
          >
            <Crown className="h-4 w-4" />
          </motion.div>
        )}
      </motion.div>

      <div className="mt-3 text-center">
        <p
          className={cn(
            "text-sm font-bold transition-colors",
            isWinner ? "text-gradient" : "text-foreground"
          )}
        >
          {team.featuredPlayer}
        </p>
        <p className="text-xs text-muted-foreground">{team.name}</p>
      </div>
    </motion.div>
  );
}
