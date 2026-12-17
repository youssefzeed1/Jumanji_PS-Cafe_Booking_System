import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  tagline?: string;
}

/**
 * The signature signal-pulse rings echo throughout the site (hero backdrop,
 * live-availability indicators) as the one recurring motif tying the brand
 * mark to the product's real-time nature.
 */
export function Logo({ className, showTagline = true, tagline = "PLAYSTATION & CAFE" }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 64 64"
        className="h-10 w-10 shrink-0"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="31" fill="#0B1230" stroke="#232B52" strokeWidth="1" />
        {/* wireless signal arcs */}
        <path d="M22 24a14 14 0 0 1 20 0" stroke="#FFC93C" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity="0.9" />
        <path d="M26 28a8 8 0 0 1 12 0" stroke="#E8352C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* controller body */}
        <path
          d="M20 38c0-4 3-7 7-7h10c4 0 7 3 7 7l1.5 6c.6 2.4-1.2 4.7-3.6 4.7-1.1 0-2.1-.5-2.8-1.4l-2-2.6a3 3 0 0 0-2.4-1.2h-4.4a3 3 0 0 0-2.4 1.2l-2 2.6c-.7.9-1.7 1.4-2.8 1.4-2.4 0-4.2-2.3-3.6-4.7L20 38Z"
          fill="url(#controllerGradient)"
        />
        <circle cx="25.5" cy="37.5" r="1.4" fill="#0B1230" />
        <circle cx="38.5" cy="37.5" r="1.4" fill="#0B1230" />
        <defs>
          <linearGradient id="controllerGradient" x1="20" y1="31" x2="44" y2="48.7" gradientUnits="userSpaceOnUse">
            <stop stopColor="#E8352C" />
            <stop offset="1" stopColor="#FFC93C" />
          </linearGradient>
        </defs>
      </svg>
      <div className="leading-tight">
        <div className="font-display text-xl font-bold tracking-wide text-jumanji-gradient">
          JUMANJI
        </div>
        {showTagline && (
          <div className="text-[10px] font-semibold tracking-[0.2em] text-white/80">
            {tagline}
          </div>
        )}
      </div>
    </div>
  );
}
