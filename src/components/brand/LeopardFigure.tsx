import { cn } from "@/lib/cn";

/**
 * Decorative mascot — an original stylized "leopard cub" figure that echoes the
 * pink-leopard companion in the pitch deck (not a copy of any existing toy).
 * Pure SVG, no image asset. Used as a playful accent throughout the site.
 */
export function LeopardFigure({
  className,
  spots = true,
}: {
  className?: string;
  spots?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 140"
      className={cn("select-none", className)}
      role="img"
      aria-label="Laid by Liyah leopard mascot"
    >
      <defs>
        <radialGradient id="lf-body" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f6c9dd" />
          <stop offset="100%" stopColor="#e18cb4" />
        </radialGradient>
      </defs>

      {/* ears */}
      <circle cx="38" cy="26" r="16" fill="url(#lf-body)" />
      <circle cx="82" cy="26" r="16" fill="url(#lf-body)" />
      <circle cx="38" cy="26" r="7" fill="#cf6f9c" />
      <circle cx="82" cy="26" r="7" fill="#cf6f9c" />

      {/* head */}
      <circle cx="60" cy="52" r="30" fill="url(#lf-body)" />

      {/* body */}
      <ellipse cx="60" cy="108" rx="30" ry="26" fill="url(#lf-body)" />

      {/* arms */}
      <ellipse cx="26" cy="96" rx="10" ry="18" fill="url(#lf-body)" transform="rotate(20 26 96)" />
      <ellipse cx="94" cy="96" rx="10" ry="18" fill="url(#lf-body)" transform="rotate(-20 94 96)" />

      {/* leopard spots */}
      {spots && (
        <g fill="#3a2230" opacity="0.6">
          <circle cx="50" cy="44" r="3" />
          <circle cx="72" cy="46" r="3.5" />
          <circle cx="60" cy="62" r="2.5" />
          <circle cx="46" cy="104" r="3.5" />
          <circle cx="74" cy="100" r="3" />
          <circle cx="62" cy="118" r="3" />
          <circle cx="55" cy="96" r="2.5" />
        </g>
      )}

      {/* face — the "XX" eyes nod to the deck's figure, kept friendly */}
      <g stroke="#2a1a24" strokeWidth="3" strokeLinecap="round">
        <path d="M46 50 l8 8 M54 50 l-8 8" />
        <path d="M66 50 l8 8 M74 50 l-8 8" />
      </g>
      <circle cx="60" cy="64" r="3" fill="#2a1a24" />
    </svg>
  );
}
