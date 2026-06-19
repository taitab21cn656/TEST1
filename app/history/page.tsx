"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { History, Target, Check, X, Clock } from "lucide-react";

import { userHistory, type HistoryItem } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const statusMeta: Record<
  HistoryItem["status"],
  { label: string; variant: "success" | "danger" | "default" | "warning"; icon: typeof Check }
> = {
  exact: { label: "Exact score", variant: "success", icon: Target },
  win: { label: "Correct", variant: "default", icon: Check },
  loss: { label: "Missed", variant: "danger", icon: X },
  pending: { label: "Pending", variant: "warning", icon: Clock },
};

const totalPoints = userHistory.reduce((s, h) => s + h.points, 0);
const settled = userHistory.filter((h) => h.status !== "pending");
const hits = settled.filter((h) => h.status !== "loss").length;
const accuracy = settled.length
  ? Math.round((hits / settled.length) * 100)
  : 0;

export default function HistoryPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="default">
          <History className="h-3.5 w-3.5" /> Your Activity
        </Badge>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Prediction <span className="text-gradient">history</span>
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Every call you&apos;ve made, how it landed, and the points it earned.
        </p>
      </header>

      {/* summary stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: "Total points", value: totalPoints },
          { label: "Accuracy", value: `${accuracy}%` },
          { label: "Predictions", value: userHistory.length },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <Card>
              <CardContent className="p-6">
                <p className="text-3xl font-black text-gradient">{s.value}</p>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="space-y-3">
        {userHistory.map((h, i) => {
          const meta = statusMeta[h.status];
          const Icon = meta.icon;
          return (
            <motion.div
              key={`${h.matchId}-${i}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Link href={`/matches/${h.matchId}`}>
                <Card className="transition-transform hover:-translate-y-1">
                  <CardContent className="flex flex-wrap items-center justify-between gap-4 p-5">
                    <div>
                      <p className="font-bold">{h.teams}</p>
                      <p className="text-xs text-muted-foreground">{h.date}</p>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Pick</p>
                        <p className="font-semibold">{h.pick}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">
                          Predicted
                        </p>
                        <p className="font-semibold">{h.predictedScore}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Actual</p>
                        <p className="font-semibold">{h.actualScore}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge variant={meta.variant}>
                        <Icon className="h-3.5 w-3.5" /> {meta.label}
                      </Badge>
                      <span className="w-10 text-right font-black text-gradient">
                        +{h.points}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
