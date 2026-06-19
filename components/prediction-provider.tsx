"use client";

import * as React from "react";
import type { Prediction, UserPrediction } from "@/lib/types";

interface PredictionContextValue {
  predictions: Record<string, UserPrediction>;
  setPrediction: (
    matchId: string,
    pick: Prediction,
    score?: { scoreA?: number; scoreB?: number }
  ) => void;
  clearPrediction: (matchId: string) => void;
}

const PredictionContext = React.createContext<PredictionContextValue | null>(
  null
);

const STORAGE_KEY = "scorecast:predictions";

export function PredictionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [predictions, setPredictions] = React.useState<
    Record<string, UserPrediction>
  >({});

  // hydrate from localStorage on mount
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setPredictions(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(predictions));
    } catch {
      /* ignore */
    }
  }, [predictions]);

  const setPrediction = React.useCallback<
    PredictionContextValue["setPrediction"]
  >((matchId, pick, score) => {
    setPredictions((prev) => ({
      ...prev,
      [matchId]: {
        matchId,
        pick,
        scoreA: score?.scoreA,
        scoreB: score?.scoreB,
        createdAt: new Date().toISOString(),
      },
    }));
  }, []);

  const clearPrediction = React.useCallback((matchId: string) => {
    setPredictions((prev) => {
      const next = { ...prev };
      delete next[matchId];
      return next;
    });
  }, []);

  const value = React.useMemo(
    () => ({ predictions, setPrediction, clearPrediction }),
    [predictions, setPrediction, clearPrediction]
  );

  return (
    <PredictionContext.Provider value={value}>
      {children}
    </PredictionContext.Provider>
  );
}

export function usePredictions() {
  const ctx = React.useContext(PredictionContext);
  if (!ctx) {
    throw new Error("usePredictions must be used within PredictionProvider");
  }
  return ctx;
}
