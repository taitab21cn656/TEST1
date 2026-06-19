"use client";

import * as React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarClock, MapPin, ArrowUpRight } from "lucide-react";

import type { Match, Prediction } from "@/lib/types";
import { usePredictions } from "@/components/prediction-provider";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlayerHighlight, type HighlightState } from "@/components/player-highlight";
import { PredictionForm } from "@/components/prediction-form";
import { WinnerAnimation } from "@/components/winner-animation";

interface MatchCardProps {
  match: Match;
  index?: number;
}

function formatKickoff(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function MatchCard({ match, index = 0 }: MatchCardProps) {
  const { predictions, setPrediction, clearPrediction } = usePredictions();
  const stored = predictions[match.id];

  // local draft state mirrors the store but lets the user tweak before submit
  const [pick, setPick] = React.useState<Prediction | null>(
    stored?.pick ?? null
  );
  const [scoreA, setScoreA] = React.useState<number | undefined>(stored?.scoreA);
  const [scoreB, setScoreB] = React.useState<number | undefined>(stored?.scoreB);
  const [submitted, setSubmitted] = React.useState<boolean>(Boolean(stored));

  const stateFor = (side: "A" | "B"): HighlightState => {
    if (!pick) return "idle";
    if (pick === "DRAW") return "draw";
    return pick === side ? "winner" : "loser";
  };

  const handleSubmit = () => {
    if (!pick) return;
    setPrediction(match.id, pick, { scoreA, scoreB });
    setSubmitted(true);
  };

  const handleReset = () => {
    clearPrediction(match.id);
    setSubmitted(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
    >
      <Card className="group relative overflow-hidden">
        {/* ambient glow */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-lime-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <CardContent className="relative space-y-5 p-5 sm:p-6">
          {/* meta row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Badge variant="default">{match.stage}</Badge>
              <Badge variant="outline">{match.group}</Badge>
            </div>
            <Link
              href={`/matches/${match.id}`}
              className="flex items-center gap-1 text-xs font-semibold text-muted-foreground transition-colors hover:text-emerald-300"
            >
              Details <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* featured players head-to-head */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
            <PlayerHighlight team={match.teamA} state={stateFor("A")} align="left" />
            <div className="flex flex-col items-center gap-1 px-1">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                vs
              </span>
              <span className="text-lg font-black text-gradient">⚔</span>
            </div>
            <PlayerHighlight team={match.teamB} state={stateFor("B")} align="right" />
          </div>

          {/* kickoff + venue */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <CalendarClock className="h-3.5 w-3.5 text-emerald-400" />
              {formatKickoff(match.kickoff)}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {match.venue}
            </span>
          </div>

          <WinnerAnimation pick={pick} teamA={match.teamA} teamB={match.teamB} />

          <PredictionForm
            teamA={match.teamA}
            teamB={match.teamB}
            pick={pick}
            scoreA={scoreA}
            scoreB={scoreB}
            submitted={submitted}
            onPick={(p) => {
              setPick(p);
              setSubmitted(false);
            }}
            onScore={(a, b) => {
              setScoreA(a);
              setScoreB(b);
            }}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        </CardContent>
      </Card>
    </motion.div>
  );
}
