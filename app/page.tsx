"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Trophy,
  Target,
  Zap,
  TrendingUp,
} from "lucide-react";

import { matches, teams } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Section } from "@/components/section";
import { PlayerHighlight } from "@/components/player-highlight";

const heroTeams = [teams.france, teams.argentina, teams.brazil, teams.portugal];

const features = [
  {
    icon: Target,
    title: "Pick the winner",
    desc: "Back a team and call the exact scoreline for bonus points.",
  },
  {
    icon: Zap,
    title: "Live hero animations",
    desc: "Your chosen star lights up the card with motion and glow.",
  },
  {
    icon: Trophy,
    title: "Climb the leaderboard",
    desc: "Earn points for correct calls and rare exact-score hits.",
  },
  {
    icon: TrendingUp,
    title: "Track your form",
    desc: "Review every prediction and your running accuracy streak.",
  },
];

export default function LandingPage() {
  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="relative grid items-center gap-10 pt-6 lg:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="default" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" /> World Cup 2026 · Prediction
              Game
            </Badge>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl"
          >
            Predict every match.{" "}
            <span className="text-gradient">Back your heroes.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-5 max-w-md text-lg text-muted-foreground"
          >
            Call the scores, watch your star player come alive, and battle
            friends to the top of the global leaderboard.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Button asChild size="lg">
              <Link href="/predict">
                Start Predicting <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/leaderboard">View Leaderboard</Link>
            </Button>
          </motion.div>

          <div className="mt-10 flex gap-8">
            {[
              { value: "32", label: "Teams" },
              { value: "64", label: "Matches" },
              { value: "12k", label: "Predictors" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl font-black text-gradient">{s.value}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* floating hero players */}
        <div className="relative h-[420px]">
          <motion.div
            className="absolute left-4 top-8"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <PlayerHighlight team={heroTeams[0]} state="winner" />
          </motion.div>
          <motion.div
            className="absolute right-6 top-0"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.35 }}
          >
            <PlayerHighlight team={heroTeams[1]} state="draw" />
          </motion.div>
          <motion.div
            className="absolute bottom-4 left-16"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <PlayerHighlight team={heroTeams[2]} state="draw" />
          </motion.div>
          <motion.div
            className="absolute bottom-12 right-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.65 }}
          >
            <PlayerHighlight team={heroTeams[3]} state="idle" />
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <Section className="space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            Built for real <span className="text-gradient">match-day</span>{" "}
            energy
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-muted-foreground">
            A premium prediction experience with the polish of a modern sports
            app.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <Card className="h-full">
                <CardContent className="space-y-3 p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Featured match teaser */}
      <Section className="space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              Featured fixtures
            </h2>
            <p className="mt-2 text-muted-foreground">
              The biggest games waiting for your call.
            </p>
          </div>
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link href="/predict">
              All matches <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.slice(0, 3).map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/matches/${m.id}`}>
                <Card className="group transition-transform hover:-translate-y-1.5">
                  <CardContent className="space-y-4 p-6">
                    <Badge variant="default">{m.stage}</Badge>
                    <div className="flex items-center justify-between text-lg font-bold">
                      <span>{m.teamA.flag} {m.teamA.code}</span>
                      <span className="text-sm text-muted-foreground">vs</span>
                      <span>{m.teamB.code} {m.teamB.flag}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{m.venue}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-transparent to-lime-400/10" />
          <CardContent className="relative flex flex-col items-center gap-5 p-10 text-center sm:p-14">
            <h2 className="max-w-xl text-3xl font-black tracking-tight sm:text-4xl">
              Your podium finish starts with one pick.
            </h2>
            <p className="max-w-md text-muted-foreground">
              Lock in your first prediction and watch your hero take the stage.
            </p>
            <Button asChild size="lg">
              <Link href="/predict">
                Make your first pick <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
