import Link from "next/link";
import { brand } from "@/lib/brand";
import { Logo } from "@/components/brand/Logo";
import { LeopardFigure } from "@/components/brand/LeopardFigure";

export function Footer() {
  return (
    <footer id="contact" className="mt-auto bg-[var(--lbl-ink)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo onDark />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            Clean, long-lasting protective styles in {brand.city}. Home-based &
            travel appointments.
          </p>
          <LeopardFigure className="mt-6 h-20 w-20 opacity-90" />
        </div>

        <div>
          <h3 className="eyebrow text-[var(--lbl-pink)]">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={`tel:${brand.contact.phone}`} className="hover:text-white">
                {brand.contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.contact.email}`} className="hover:text-white break-all">
                {brand.contact.email}
              </a>
            </li>
            <li>
              <a href={brand.contact.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                @{brand.contact.instagram}
              </a>
            </li>
            <li className="text-white/50">{brand.location}</li>
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-[var(--lbl-pink)]">Hours</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {brand.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-3">
                <span>{h.days}</span>
                <span className="text-white/50">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow text-[var(--lbl-pink)]">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/book" className="hover:text-white">Book an appointment</Link></li>
            <li><Link href="/login" className="hover:text-white">Client login</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">My appointments</Link></li>
            <li><Link href="/#services" className="hover:text-white">Service menu</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span>Tag me, get featured — @{brand.contact.instagram} 💗</span>
        </div>
      </div>
    </footer>
  );
}
