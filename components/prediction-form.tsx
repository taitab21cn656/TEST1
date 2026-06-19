"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";

import type { Prediction, Team } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PredictionFormProps {
  teamA: Team;
  teamB: Team;
  pick: Prediction | null;
  scoreA?: number;
  scoreB?: number;
  submitted: boolean;
  onPick: (pick: Prediction) => void;
  onScore: (scoreA: number, scoreB: number) => void;
  onSubmit: () => void;
  onReset: () => void;
}

function PickButton({
  active,
  label,
  onClick,
  children,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={cn(
        "relative flex-1 rounded-xl border px-3 py-2.5 text-sm font-semibold transition-all",
        active
          ? "border-emerald-400/60 text-emerald-200"
          : "border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground"
      )}
    >
      {active && (
        <motion.span
          layoutId="pickActive"
          className="absolute inset-0 rounded-xl bg-emerald-500/15 shadow-glow"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <span className="relative z-10 flex items-center justify-center gap-1.5">
        {children}
      </span>
    </button>
  );
}

export function PredictionForm({
  teamA,
  teamB,
  pick,
  scoreA,
  scoreB,
  submitted,
  onPick,
  onScore,
  onSubmit,
  onReset,
}: PredictionFormProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <PickButton
          active={pick === "A"}
          label={`Predict ${teamA.name} win`}
          onClick={() => onPick("A")}
        >
          {teamA.code}
        </PickButton>
        <PickButton
          active={pick === "DRAW"}
          label="Predict a draw"
          onClick={() => onPick("DRAW")}
        >
          <Minus className="h-3.5 w-3.5" /> Draw
        </PickButton>
        <PickButton
          active={pick === "B"}
          label={`Predict ${teamB.name} win`}
          onClick={() => onPick("B")}
        >
          {teamB.code}
        </PickButton>
      </div>

      {/* optional scoreline */}
      <div className="flex items-center justify-center gap-3">
        <Input
          type="number"
          min={0}
          inputMode="numeric"
          aria-label={`${teamA.name} predicted score`}
          value={scoreA ?? ""}
          onChange={(e) =>
            onScore(Number(e.target.value || 0), scoreB ?? 0)
          }
          className="w-16 text-center text-lg font-bold"
        />
        <span className="text-sm font-semibold text-muted-foreground">vs</span>
        <Input
          type="number"
          min={0}
          inputMode="numeric"
          aria-label={`${teamB.name} predicted score`}
          value={scoreB ?? ""}
          onChange={(e) =>
            onScore(scoreA ?? 0, Number(e.target.value || 0))
          }
          className="w-16 text-center text-lg font-bold"
        />
      </div>

      {submitted ? (
        <Button
          variant="outline"
          className="w-full"
          onClick={onReset}
        >
          <Check className="h-4 w-4 text-emerald-400" /> Prediction locked —
          edit
        </Button>
      ) : (
        <Button
          className="w-full"
          disabled={!pick}
          onClick={onSubmit}
        >
          Submit Prediction
        </Button>
      )}
    </div>
  );
}
