"use client";

import { motion } from "framer-motion";
import { ListChecks } from "lucide-react";

import { matches } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MatchCard } from "@/components/match-card";

const upcoming = matches.filter((m) => !m.result);
const finished = matches.filter((m) => m.result);

function MatchGrid({ list }: { list: typeof matches }) {
  if (list.length === 0) {
    return (
      <p className="py-16 text-center text-muted-foreground">
        No matches in this view yet.
      </p>
    );
  }
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {list.map((m, i) => (
        <MatchCard key={m.id} match={m} index={i} />
      ))}
    </div>
  );
}

export default function PredictPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Badge variant="default">
          <ListChecks className="h-3.5 w-3.5" /> Prediction Hub
        </Badge>
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-black tracking-tight sm:text-4xl"
        >
          Make your <span className="text-gradient">predictions</span>
        </motion.h1>
        <p className="max-w-xl text-muted-foreground">
          Choose a winner or call a draw, optionally guess the exact scoreline,
          then watch your featured player take the spotlight.
        </p>
      </header>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="finished">Finished</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <MatchGrid list={matches} />
        </TabsContent>
        <TabsContent value="upcoming">
          <MatchGrid list={upcoming} />
        </TabsContent>
        <TabsContent value="finished">
          <MatchGrid list={finished} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
