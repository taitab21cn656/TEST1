"use client";

import * as React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, CalendarClock, MapPin, Users } from "lucide-react";

import { getMatch } from "@/lib/mock-data";
import type { Prediction } from "@/lib/types";
import { usePredictions } from "@/components/prediction-provider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayerHighlight, type HighlightState } from "@/components/player-highlight";
import { PredictionForm } from "@/components/prediction-form";
import { WinnerAnimation } from "@/components/winner-animation";

export default function MatchDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const match = getMatch(params.id);
  const { predictions, setPrediction, clearPrediction } = usePredictions();

  const stored = match ? predictions[match.id] : undefined;
  const [pick, setPick] = React.useState<Prediction | null>(stored?.pick ?? null);
  const [scoreA, setScoreA] = React.useState<number | undefined>(stored?.scoreA);
  const [scoreB, setScoreB] = React.useState<number | undefined>(stored?.scoreB);
  const [submitted, setSubmitted] = React.useState(Boolean(stored));

  if (!match) return notFound();

  const stateFor = (side: "A" | "B"): HighlightState => {
    if (!pick) return "idle";
    if (pick === "DRAW") return "draw";
    return pick === side ? "winner" : "loser";
  };

  const kickoff = new Date(match.kickoff).toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="space-y-8">
      <Link
        href="/predict"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-emerald-300"
      >
        <ArrowLeft className="h-4 w-4" /> Back to matches
      </Link>

      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="default">{match.stage}</Badge>
        <Badge variant="outline">{match.group}</Badge>
        {match.result && (
          <Badge variant="secondary">
            Full time {match.result.scoreA}–{match.result.scoreB}
          </Badge>
        )}
      </div>

      {/* hero head-to-head */}
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-lime-400/5" />
        <CardContent className="relative p-6 sm:p-10">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center"
            >
              <PlayerHighlight team={match.teamA} state={stateFor("A")} align="left" />
            </motion.div>

            <div className="flex flex-col items-center gap-1">
              <span className="text-5xl font-black text-gradient">VS</span>
              {match.result && (
                <span className="text-lg font-bold">
                  {match.result.scoreA} – {match.result.scoreB}
                </span>
              )}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex justify-center"
            >
              <PlayerHighlight team={match.teamB} state={stateFor("B")} align="right" />
            </motion.div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        {/* prediction panel */}
        <Card>
          <CardContent className="space-y-5 p-6">
            <h2 className="text-xl font-black tracking-tight">
              Your prediction
            </h2>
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
              onSubmit={() => {
                if (!pick) return;
                setPrediction(match.id, pick, { scoreA, scoreB });
                setSubmitted(true);
              }}
              onReset={() => {
                clearPrediction(match.id);
                setSubmitted(false);
              }}
            />
          </CardContent>
        </Card>

        {/* match info */}
        <Card>
          <CardContent className="space-y-4 p-6">
            <h2 className="text-xl font-black tracking-tight">Match info</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <CalendarClock className="h-4 w-4 text-emerald-400" />
                {kickoff}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-emerald-400" />
                {match.venue}
              </li>
              <li className="flex items-center gap-3">
                <Users className="h-4 w-4 text-emerald-400" />
                {match.teamA.name} vs {match.teamB.name}
              </li>
            </ul>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {[match.teamA, match.teamB].map((t) => (
                <div
                  key={t.id}
                  className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                >
                  <p className="text-2xl">{t.flag}</p>
                  <p className="mt-1 text-sm font-bold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">
                    ⭐ {t.featuredPlayer}
                  </p>
                </div>
              ))}
            </div>

            <Button asChild variant="outline" className="w-full">
              <Link href="/leaderboard">See the leaderboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
