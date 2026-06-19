import type { Team } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TeamBadgeProps {
  team: Team;
  size?: "sm" | "md" | "lg";
  showCode?: boolean;
  className?: string;
}

const sizeMap = {
  sm: { wrap: "text-sm gap-1.5", flag: "text-lg" },
  md: { wrap: "text-base gap-2", flag: "text-2xl" },
  lg: { wrap: "text-lg gap-2.5", flag: "text-3xl" },
};

/**
 * Lightweight, non-copyrighted team identity chip: unicode flag + name.
 */
export function TeamBadge({
  team,
  size = "md",
  showCode = false,
  className,
}: TeamBadgeProps) {
  const s = sizeMap[size];
  return (
    <div className={cn("flex items-center font-semibold", s.wrap, className)}>
      <span className={cn("leading-none", s.flag)} aria-hidden>
        {team.flag}
      </span>
      <span className="truncate">{showCode ? team.code : team.name}</span>
    </div>
  );
}
