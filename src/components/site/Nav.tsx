"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { useAuth } from "@/components/auth/AuthProvider";
import { cn } from "@/lib/cn";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#policies", label: "Policies" },
  { href: "/#hours", label: "Hours" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const { client, loading } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--lbl-line)] bg-[var(--lbl-cream)]/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--lbl-ink)]/70 transition-colors hover:text-[var(--lbl-pink-deep)]"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {!loading && client ? (
            <ButtonLink href="/dashboard" size="sm" variant="dark">
              My Appointments
            </ButtonLink>
          ) : (
            <ButtonLink href="/login" size="sm" variant="ghost">
              Client Login
            </ButtonLink>
          )}
          <ButtonLink href="/book" size="sm">
            Book Now
          </ButtonLink>
        </div>

        {/* mobile toggle */}
        <button
          className="md:hidden rounded-full p-2 text-[var(--lbl-ink)]"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </nav>

      {/* mobile drawer */}
      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-[var(--lbl-line)] transition-all duration-300",
          open ? "max-h-96" : "max-h-0"
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--lbl-ink)]/80 hover:bg-[var(--lbl-pink-soft)]"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-2">
            {!loading && client ? (
              <ButtonLink href="/dashboard" size="sm" variant="dark" className="flex-1">
                My Appointments
              </ButtonLink>
            ) : (
              <ButtonLink href="/login" size="sm" variant="outline" className="flex-1">
                Client Login
              </ButtonLink>
            )}
            <ButtonLink href="/book" size="sm" className="flex-1">
              Book Now
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
