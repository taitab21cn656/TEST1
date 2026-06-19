"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

import { leaderboard } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { LeaderboardTable } from "@/components/leaderboard-table";

const podium = leaderboard.slice(0, 3);

export default function LeaderboardPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="default">
          <Trophy className="h-3.5 w-3.5" /> Global Rankings
        </Badge>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          The <span className="text-gradient">leaderboard</span>
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Points are awarded for correct outcomes, with bonus points for exact
          scorelines. Keep your streak alive.
        </p>
      </header>

      {/* podium */}
      <div className="grid gap-4 sm:grid-cols-3">
        {podium.map((p, i) => {
          const order = [1, 0, 2][i]; // visual: 2nd, 1st, 3rd
          const entry = podium[order] ?? p;
          return (
            <motion.div
              key={entry.user}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
              className={i === 1 ? "sm:-mt-4" : ""}
            >
              <Card
                className={
                  entry.rank === 1
                    ? "border-emerald-400/40 shadow-glow"
                    : ""
                }
              >
                <CardContent className="flex flex-col items-center gap-2 p-6 text-center">
                  <span className="text-4xl">{entry.avatar}</span>
                  <Badge
                    variant={entry.rank === 1 ? "success" : "secondary"}
                  >
                    #{entry.rank}
                  </Badge>
                  <p className="font-bold">{entry.user}</p>
                  <p className="text-2xl font-black text-gradient">
                    {entry.points}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {entry.exact} exact · {entry.correct} correct
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <Card>
        <CardContent className="p-2 sm:p-4">
          <LeaderboardTable entries={leaderboard} />
        </CardContent>
      </Card>
    </div>
  );
}
