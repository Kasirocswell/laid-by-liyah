import Link from "next/link";
import { cn } from "@/lib/cn";

/**
 * Wordmark. "Laid by Liyah" with the signature script on "Liyah",
 * echoing the deck's leopard "Love" lettering.
 */
export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex items-baseline gap-1.5", className)}
      aria-label="Laid by Liyah — home"
    >
      <span
        className={cn(
          "eyebrow text-[0.6rem] sm:text-xs",
          onDark ? "text-white/70" : "text-[var(--lbl-ink)]/60"
        )}
      >
        Laid by
      </span>
      <span
        className={cn(
          "script text-3xl sm:text-4xl leading-none transition-colors",
          onDark
            ? "text-[var(--lbl-pink)] group-hover:text-white"
            : "text-[var(--lbl-pink-deep)] group-hover:text-[var(--lbl-ink)]"
        )}
      >
        Liyah
      </span>
    </Link>
  );
}
