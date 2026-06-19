"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Save, Check } from "lucide-react";

import { matches } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TeamBadge } from "@/components/team-badge";

interface ResultDraft {
  scoreA: string;
  scoreB: string;
  saved: boolean;
}

export default function AdminPage() {
  const [drafts, setDrafts] = React.useState<Record<string, ResultDraft>>(() =>
    Object.fromEntries(
      matches.map((m) => [
        m.id,
        {
          scoreA: m.result ? String(m.result.scoreA) : "",
          scoreB: m.result ? String(m.result.scoreB) : "",
          saved: Boolean(m.result),
        },
      ])
    )
  );

  const update = (id: string, patch: Partial<ResultDraft>) =>
    setDrafts((prev) => ({
      ...prev,
      [id]: { ...prev[id], ...patch, saved: false },
    }));

  const save = (id: string) =>
    setDrafts((prev) => ({ ...prev, [id]: { ...prev[id], saved: true } }));

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="warning">
          <ShieldCheck className="h-3.5 w-3.5" /> Admin · Restricted
        </Badge>
        <h1 className="text-3xl font-black tracking-tight sm:text-4xl">
          Enter <span className="text-gradient">real results</span>
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Record final scores as matches conclude. Results feed scoring and the
          leaderboard. (Demo: results are held in local state.)
        </p>
      </header>

      <div className="space-y-4">
        {matches.map((m, i) => {
          const d = drafts[m.id];
          return (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card>
                <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{m.stage}</Badge>
                  </div>

                  <div className="grid flex-1 grid-cols-[1fr_auto_1fr] items-center gap-3">
                    <TeamBadge team={m.teamA} className="justify-end text-right" />
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min={0}
                        aria-label={`${m.teamA.name} final score`}
                        value={d.scoreA}
                        onChange={(e) => update(m.id, { scoreA: e.target.value })}
                        className="w-14 text-center text-lg font-bold"
                      />
                      <span className="text-muted-foreground">–</span>
                      <Input
                        type="number"
                        min={0}
                        aria-label={`${m.teamB.name} final score`}
                        value={d.scoreB}
                        onChange={(e) => update(m.id, { scoreB: e.target.value })}
                        className="w-14 text-center text-lg font-bold"
                      />
                    </div>
                    <TeamBadge team={m.teamB} />
                  </div>

                  <Button
                    variant={d.saved ? "outline" : "default"}
                    size="sm"
                    onClick={() => save(m.id)}
                    disabled={d.scoreA === "" || d.scoreB === ""}
                  >
                    {d.saved ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-400" /> Saved
                      </>
                    ) : (
                      <>
                        <Save className="h-4 w-4" /> Save
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
