/**
 * Fixed ambient background: dark navy gradient + pitch grid + glow orbs.
 * Rendered once behind all pages.
 */
export function SiteBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b18] via-[#0a1124] to-[#05080f]" />
      <div className="absolute inset-0 pitch-grid opacity-60" />
      {/* glow orbs */}
      <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-emerald-500/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute -right-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-lime-400/15 blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-0 left-1/2 h-[24rem] w-[24rem] -translate-x-1/2 rounded-full bg-emerald-600/10 blur-[140px]" />
      {/* center pitch circle accent */}
      <div className="absolute left-1/2 top-1/2 h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-400/5" />
    </div>
  );
}
