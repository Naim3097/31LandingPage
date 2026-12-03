import type { Metadata, Viewport } from "next";
import { Archivo, Figtree } from "next/font/google";
import { event } from "@/content/event";
import "./globals.css";

// Body: geometric sans close to the brand site's Euclid Circular A.
const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

// Display: heavy grotesque with a width axis, close to the logo's "CAFE & COLLECTIBLES".
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const title = `${event.name} · ${event.dateDisplay}`;
const description =
  "Launch-day deals, live bidding, contests and giveaways. RSVP for 31 Cafe and Collectibles Launch Day on Saturday, 12.12.2026 and get a lucky draw entry. Walk-ins welcome.";

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL) } : {}),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: event.brand,
    title,
    description,
    locale: "en_MY",
    images: [{ url: "/og/launch-day.jpg", width: 1200, height: 630, alt: "31 Cafe and Collectibles Launch Day, 12.12.2026" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og/launch-day.jpg"],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#04050d",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-MY" className={`${figtree.variable} ${archivo.variable}`}>
      <body>{children}</body>
    </html>
  );
}
