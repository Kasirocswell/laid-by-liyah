import type { Service } from "./types";

/**
 * SERVICE MENU — placeholder pricing.
 *
 * ⚠️ Liyah: the pitch deck didn't include a price list, so these are
 * representative protective styles with sample prices/durations. Edit the
 * names, prices, and durations here and they update everywhere on the site.
 * The $25 deposit is INCLUDED in each price (per the deck).
 */
export const services: Service[] = [
  {
    id: "knotless-medium",
    name: "Medium Knotless Braids",
    category: "Knotless Braids",
    price: 160,
    durationMinutes: 300,
    description:
      "Clean, lightweight medium knotless braids for a long-lasting protective style.",
  },
  {
    id: "knotless-small",
    name: "Small Knotless Braids",
    category: "Knotless Braids",
    price: 220,
    durationMinutes: 420,
    description:
      "Small, detailed knotless braids. More braids, more time — beautifully neat.",
  },
  {
    id: "knotless-large",
    name: "Large Knotless Braids",
    category: "Knotless Braids",
    price: 130,
    durationMinutes: 210,
    description: "Bold, quick large knotless braids that still feel lightweight.",
  },
  {
    id: "boho-medium",
    name: "Boho / Goddess Braids",
    category: "Boho / Goddess",
    price: 190,
    durationMinutes: 360,
    description:
      "Knotless braids with curly human-hair pieces for that soft boho look.",
  },
  {
    id: "feedin-cornrows",
    name: "Feed-in Cornrows",
    category: "Cornrows / Feed-in",
    price: 90,
    durationMinutes: 150,
    description: "Sleek feed-in cornrows, straight-back or in a custom design.",
  },
  {
    id: "stitch-braids",
    name: "Stitch Braids",
    category: "Cornrows / Feed-in",
    price: 110,
    durationMinutes: 180,
    description: "Crisp, defined stitch braids in your choice of layout.",
  },
  {
    id: "passion-twists",
    name: "Passion Twists",
    category: "Twists & Locs",
    price: 170,
    durationMinutes: 330,
    description: "Bouncy, textured passion twists with a soft, romantic finish.",
  },
  {
    id: "kids-braids",
    name: "Kids Protective Style",
    category: "Kids",
    price: 75,
    durationMinutes: 150,
    description: "Gentle, age-appropriate protective styling for little ones.",
  },

  // ---- Add-ons ----
  {
    id: "addon-styling",
    name: "Styling (curl / straighten / crimp)",
    category: "Add-ons",
    price: 20,
    durationMinutes: 30,
    description:
      "Add curling, straightening, or crimping. Let Liyah know before your appointment.",
    addOn: true,
  },
  {
    id: "addon-provided-hair",
    name: "Provided Hair",
    category: "Add-ons",
    price: 45,
    durationMinutes: 0,
    description:
      "Have Liyah supply the braiding hair (must be arranged prior to your appointment).",
    addOn: true,
  },
  {
    id: "addon-travel",
    name: "Travel / Mobile Appointment",
    category: "Add-ons",
    price: 30,
    durationMinutes: 0,
    description:
      "Stress-free travel within San Antonio. Final fee depends on your location.",
    addOn: true,
  },
];

export function getService(id: string): Service | undefined {
  return services.find((s) => s.id === id);
}

export function serviceCategories(): string[] {
  return [...new Set(services.filter((s) => !s.addOn).map((s) => s.category))];
}

export function formatPrice(usd: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(usd);
}

export function formatDuration(minutes: number): string {
  if (minutes === 0) return "—";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h} hr`;
  return `${h} hr ${m} min`;
}
