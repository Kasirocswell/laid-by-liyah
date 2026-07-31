import Link from "next/link";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { ButtonLink } from "@/components/ui/Button";
import { LeopardFigure } from "@/components/brand/LeopardFigure";
import { brand } from "@/lib/brand";
import {
  services,
  serviceCategories,
  formatPrice,
  formatDuration,
} from "@/lib/services";

export default function Home() {
  const categories = serviceCategories();
  const addOns = services.filter((s) => s.addOn);

  return (
    <>
      <Nav />
      <main>
        {/* ---------------- HERO ---------------- */}
        <section className="relative overflow-hidden leopard">
          <div className="bg-[var(--lbl-rose-bg)]/70">
            <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-20 sm:py-28 lg:grid-cols-2">
              <div className="order-2 lg:order-1">
                <p className="eyebrow text-[var(--lbl-ink)]/70">
                  Welcome to my booking site
                </p>
                <h1 className="mt-3 flex flex-col leading-none">
                  <span className="script text-6xl text-white drop-shadow-sm sm:text-8xl">
                    Hey Love
                  </span>
                </h1>
                <p className="mt-6 max-w-md text-lg font-medium text-[var(--lbl-ink)]">
                  Are you prepared{" "}
                  <span className="inline-block rounded bg-[var(--lbl-ink)] px-2 py-0.5 text-white">
                    to book your spot?
                  </span>
                </p>
                <p className="mt-4 max-w-md text-sm text-[var(--lbl-ink)]/70">
                  Clean, neat, long-lasting protective styles that prioritize the
                  health of your natural hair. All prices include your $
                  {brand.deposit} deposit.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/book" size="lg" variant="dark">
                    Book your spot
                  </ButtonLink>
                  <ButtonLink href="/login" size="lg" variant="outline">
                    Client login
                  </ButtonLink>
                </div>
                <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold text-[var(--lbl-ink)]">
                  📍 {brand.location}
                </p>
              </div>

              <div className="order-1 flex justify-center lg:order-2">
                <div className="relative">
                  <div className="absolute -inset-6 rounded-[3rem] bg-white/30 blur-2xl" />
                  <LeopardFigure className="floaty relative h-64 w-64 drop-shadow-xl sm:h-80 sm:w-80" />
                </div>
              </div>
            </div>
          </div>
          <div className="torn-bottom h-6 bg-[var(--lbl-cream)]" />
        </section>

        {/* ---------------- MEET STYLIST ---------------- */}
        <section className="marble">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 lg:grid-cols-2">
            <div>
              <h2 className="serif text-5xl font-black leading-none text-[var(--lbl-ink)] sm:text-6xl">
                MEET YOUR
              </h2>
              <p className="script -mt-1 text-5xl text-[var(--lbl-ink)]">
                Hair stylist
              </p>
              <p className="mt-6 max-w-lg leading-relaxed text-[var(--lbl-ink)]/75">
                {brand.bio}
              </p>
              <div className="mt-6 inline-block bg-[var(--lbl-ink)] px-5 py-2 text-sm font-semibold uppercase tracking-wide text-white">
                Book today — slots book fast!
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-64 rounded-2xl border-4 border-[var(--lbl-ink)] bg-white p-3 shadow-xl sm:w-72">
                <div className="flex aspect-[3/4] items-center justify-center rounded-lg bg-[var(--lbl-pink-soft)]">
                  <LeopardFigure className="h-32 w-32 opacity-80" />
                </div>
                <p className="script mt-2 text-center text-3xl text-[var(--lbl-ink)]">
                  {brand.stylist}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- SERVICES ---------------- */}
        <section id="services" className="bg-[var(--lbl-cream)]">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="text-center">
              <p className="eyebrow text-[var(--lbl-pink-deep)]">The menu</p>
              <h2 className="serif mt-2 text-4xl font-black text-[var(--lbl-ink)] sm:text-5xl">
                Services & Pricing
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-[var(--lbl-ink)]/60">
                Every price includes your ${brand.deposit} non-refundable deposit.
                Prices are sample placeholders — update anytime.
              </p>
            </div>

            <div className="mt-12 space-y-12">
              {categories.map((cat) => (
                <div key={cat}>
                  <h3 className="script text-3xl text-[var(--lbl-pink-deep)]">
                    {cat}
                  </h3>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {services
                      .filter((s) => s.category === cat)
                      .map((s) => (
                        <div
                          key={s.id}
                          className="group flex flex-col rounded-2xl border border-[var(--lbl-line)] bg-white p-5 transition-all hover:-translate-y-1 hover:border-[var(--lbl-pink)] hover:shadow-lg"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h4 className="font-semibold text-[var(--lbl-ink)]">
                              {s.name}
                            </h4>
                            <span className="whitespace-nowrap rounded-full bg-[var(--lbl-pink-soft)] px-3 py-1 text-sm font-bold text-[var(--lbl-pink-deep)]">
                              {formatPrice(s.price)}
                            </span>
                          </div>
                          <p className="mt-2 flex-1 text-sm text-[var(--lbl-ink)]/60">
                            {s.description}
                          </p>
                          <div className="mt-4 flex items-center justify-between">
                            <span className="text-xs text-[var(--lbl-ink)]/50">
                              ⏱ {formatDuration(s.durationMinutes)}
                            </span>
                            <Link
                              href={`/book?service=${s.id}`}
                              className="text-xs font-semibold text-[var(--lbl-pink-deep)] hover:underline"
                            >
                              Book →
                            </Link>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}

              {/* Add-ons */}
              <div>
                <h3 className="script text-3xl text-[var(--lbl-pink-deep)]">
                  Add-ons & Travel
                </h3>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {addOns.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-2xl border border-dashed border-[var(--lbl-pink)] bg-[var(--lbl-pink-soft)]/30 p-5"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-[var(--lbl-ink)]">
                          {s.name}
                        </h4>
                        <span className="text-sm font-bold text-[var(--lbl-pink-deep)]">
                          +{formatPrice(s.price)}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[var(--lbl-ink)]/60">
                        {s.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- POLICIES ---------------- */}
        <section id="policies" className="bg-[var(--lbl-ink)] text-white">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="text-center">
              <h2 className="serif inline text-4xl font-black text-[var(--lbl-pink)] sm:text-5xl">
                BOOKING{" "}
              </h2>
              <span className="script text-5xl text-white">Policies</span>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {brand.policies.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <h3 className="text-lg font-semibold text-[var(--lbl-pink)]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <h3 className="serif text-3xl font-black text-[var(--lbl-pink)]">
                IMPORTANT — before you come
              </h3>
              <div className="mt-8 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
                {brand.prep.map((p) => (
                  <div key={p.title}>
                    <h4 className="font-semibold text-[var(--lbl-pink)]">
                      {p.title}
                    </h4>
                    <p className="mt-2 text-sm text-white/60">{p.body}</p>
                  </div>
                ))}
              </div>
              <p className="mx-auto mt-10 max-w-2xl rounded-full border border-[var(--lbl-pink)]/40 px-6 py-4 text-sm text-white/80">
                {brand.travel}
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- HOURS + PAYMENTS ---------------- */}
        <section id="hours" className="marble">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-2">
            <div>
              <p className="eyebrow text-[var(--lbl-pink-deep)]">When we&apos;re open</p>
              <h2 className="serif mt-2 text-4xl font-black text-[var(--lbl-ink)]">
                Business Hours
              </h2>
              <div className="mt-6 divide-y divide-[var(--lbl-line)] rounded-2xl border border-[var(--lbl-line)] bg-white">
                {brand.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between px-5 py-4"
                  >
                    <span className="font-semibold text-[var(--lbl-ink)]">
                      {h.days}
                    </span>
                    <span className="flex items-center gap-2 text-sm text-[var(--lbl-ink)]/70">
                      {h.time}
                      {h.note && (
                        <span className="rounded-full bg-[var(--lbl-pink-soft)] px-2 py-0.5 text-xs font-semibold text-[var(--lbl-pink-deep)]">
                          {h.note}
                        </span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[var(--lbl-ink)]/50">
                {brand.hoursNote}
              </p>
            </div>

            <div>
              <p className="eyebrow text-[var(--lbl-pink-deep)]">We accept</p>
              <h2 className="serif mt-2 text-4xl font-black text-[var(--lbl-ink)]">
                Mobile Payments
              </h2>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {brand.payments.map((p) => (
                  <div
                    key={p}
                    className="rounded-xl border border-[var(--lbl-line)] bg-white px-4 py-4 text-center text-sm font-semibold text-[var(--lbl-ink)]"
                  >
                    {p}
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-[var(--lbl-ink)]/50">
                Deposits are taken online. Remaining balance is due at the end of
                your service.
              </p>
            </div>
          </div>
        </section>

        {/* ---------------- FINAL CTA ---------------- */}
        <section className="leopard">
          <div className="bg-[var(--lbl-rose-bg)]/70">
            <div className="mx-auto max-w-3xl px-5 py-20 text-center">
              <LeopardFigure className="floaty mx-auto h-24 w-24" />
              <h2 className="serif mt-4 text-4xl font-black text-[var(--lbl-ink)] sm:text-5xl">
                Ready to get laid by Liyah?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[var(--lbl-ink)]/70">
                Book your spot, secure it with your deposit, and log in anytime to
                see your appointment details.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/book" size="lg" variant="dark">
                  Book your spot
                </ButtonLink>
                <ButtonLink href="/signup" size="lg" variant="outline">
                  Create an account
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
