import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { PredictionProvider } from "@/components/prediction-provider";
import { SiteBackground } from "@/components/site-background";
import { Navbar } from "@/components/navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ScoreCast — World Cup Score Predictions",
  description:
    "Predict match scores, back your favourite teams and climb the leaderboard in a premium World Cup-style prediction game.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans`}>
        <SiteBackground />
        <PredictionProvider>
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 pb-24 pt-8">{children}</main>
          <footer className="border-t border-white/5 py-8 text-center text-xs text-muted-foreground">
            ScoreCast · Built for the love of the game · Mock data, no official
            logos used.
          </footer>
        </PredictionProvider>
      </body>
    </html>
  );
}
