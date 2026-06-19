# ⚽ ScoreCast — World Cup Score Prediction App

A premium, modern football score-prediction web app for a World Cup-style
tournament. Pick winners, call exact scorelines, and watch your featured star
player become the **hero** of the match card with motion, glow and emphasis.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS · shadcn/ui-style
components · Framer Motion · lucide-react**.

## ✨ Highlights

- **Hero player animations** — when you predict a winner, that team's featured
  player scales up, glows, floats and earns a “Predicted Winner” crown badge,
  while the losing side is de-emphasised (dimmed + desaturated). Predict a draw
  and both players get a balanced, subtle animation.
- **Premium sports dashboard UI** — dark navy gradient, football pitch grid,
  glow orbs and glassmorphism cards. Accent palette of emerald / lime / white.
- **Smooth motion everywhere** — entrance reveals, animated tab indicators,
  page transitions, hover lifts and floating featured players.
- **Mobile-first responsive** layout throughout.

## 🗺️ Pages

| Route             | Description                                   |
| ----------------- | --------------------------------------------- |
| `/`               | Landing page with hero + featured fixtures    |
| `/predict`        | Prediction hub (All / Upcoming / Finished)    |
| `/matches/[id]`   | Match detail with large hero head-to-head     |
| `/leaderboard`    | Podium + global rankings table                |
| `/admin`          | Enter real match results                      |
| `/history`        | Your prediction history + accuracy stats      |

## 🧩 Reusable components

`MatchCard` · `PlayerHighlight` · `PredictionForm` · `WinnerAnimation` ·
`LeaderboardTable` · `TeamBadge` — plus a `PredictionProvider` (React context +
localStorage) so picks persist across pages, and shared `Navbar`,
`SiteBackground` and `Section` primitives.

## 🏃 Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## 🖼️ Assets

Featured-player portraits are **locally generated, non-copyrighted SVG
placeholders** in `public/assets/players/{team}.svg`. Drop in your own licensed
images at the same paths (e.g. `france.png`) and update `lib/mock-data.ts`.
Regenerate the placeholders with:

```bash
node scripts/gen-players.mjs
```

Team identity uses unicode flag emoji rather than official logos to avoid
copyrighted marks.

## 🗂️ Structure

```
app/                 # routes (App Router) + template page transitions
components/          # feature components + ui/ (shadcn-style primitives)
lib/                 # types, mock data, utils
public/assets/players # generated SVG player portraits
scripts/             # placeholder asset generator
```

All teams, players, matches, leaderboard and history use **mock data** in
`lib/mock-data.ts`.
