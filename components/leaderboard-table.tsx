"use client";

import { motion } from "framer-motion";
import { Crown, Flame, Medal, Target } from "lucide-react";

import type { LeaderboardEntry } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
}

function RankMedal({ rank }: { rank: number }) {
  if (rank === 1)
    return <Crown className="h-5 w-5 text-lime-300" aria-label="1st" />;
  if (rank <= 3)
    return (
      <Medal
        className={cn(
          "h-5 w-5",
          rank === 2 ? "text-slate-300" : "text-amber-500"
        )}
        aria-label={`${rank}${rank === 2 ? "nd" : "rd"}`}
      />
    );
  return <span className="text-sm font-bold text-muted-foreground">{rank}</span>;
}

export function LeaderboardTable({ entries }: LeaderboardTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-12">#</TableHead>
          <TableHead>Player</TableHead>
          <TableHead className="text-right">Points</TableHead>
          <TableHead className="hidden text-right sm:table-cell">Correct</TableHead>
          <TableHead className="hidden text-right sm:table-cell">Exact</TableHead>
          <TableHead className="text-right">Streak</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {entries.map((entry, i) => {
          const isYou = entry.user === "You";
          return (
            <motion.tr
              key={entry.user}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className={cn(
                "border-b border-white/5 transition-colors hover:bg-white/5",
                isYou && "bg-emerald-500/10 hover:bg-emerald-500/15"
              )}
            >
              <TableCell>
                <span className="grid h-8 w-8 place-items-center">
                  <RankMedal rank={entry.rank} />
                </span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5 text-lg">
                    {entry.avatar}
                  </span>
                  <div>
                    <p className="font-semibold">
                      {entry.user}
                      {isYou && (
                        <Badge variant="default" className="ml-2">
                          You
                        </Badge>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {entry.played} played
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <span className="text-lg font-black text-gradient">
                  {entry.points}
                </span>
              </TableCell>
              <TableCell className="hidden text-right text-muted-foreground sm:table-cell">
                {entry.correct}
              </TableCell>
              <TableCell className="hidden text-right sm:table-cell">
                <span className="inline-flex items-center gap-1 text-emerald-300">
                  <Target className="h-3.5 w-3.5" />
                  {entry.exact}
                </span>
              </TableCell>
              <TableCell className="text-right">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 font-semibold",
                    entry.streak > 0 ? "text-amber-300" : "text-muted-foreground"
                  )}
                >
                  <Flame className="h-3.5 w-3.5" />
                  {entry.streak}
                </span>
              </TableCell>
            </motion.tr>
          );
        })}
      </TableBody>
    </Table>
  );
}
