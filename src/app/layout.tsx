import type { Metadata, Viewport } from "next";
import { Playfair_Display, Poppins, Dancing_Script } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { brand } from "@/lib/brand";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
});

const script = Dancing_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} — Booking`,
    template: `%s · ${brand.name}`,
  },
  description: `${brand.name}: clean, long-lasting protective styles in ${brand.city}. Book your spot, pay your deposit, and manage your appointments.`,
  openGraph: {
    title: `${brand.name}`,
    description: `Clean, long-lasting protective styles in ${brand.city}. Book your spot today — slots book fast!`,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e7a3c1",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${playfair.variable} ${script.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
