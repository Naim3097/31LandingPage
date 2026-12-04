import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { event } from "@/content/event";
import { meta } from "@/content/meta";
import { headScript } from "@/lib/time";
import "./globals.css";

// Figtree, the free stand-in for the site's Euclid Circular A: the only face on the page.
const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const title = meta.title;
// After the launch (event.launchOver) the snippet stops selling the launch-day offers
const description = event.launchOver ? meta.descriptionAfter : meta.description;
const ogImage = meta.ogImage;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: event.brand,
    title,
    description,
    locale: "en_MY",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage],
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

/** One Event object (Appendix B). No `offers`: the ETB prices are not ticket offers. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.name,
  description,
  startDate: event.startsAt,
  endDate: event.endsAt,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: event.venue.name,
    address: {
      "@type": "PostalAddress",
      streetAddress: event.venue.streetAddress,
      addressLocality: event.venue.locality,
      postalCode: event.venue.postalCode,
      addressRegion: event.venue.region,
      addressCountry: event.venue.country,
    },
  },
  organizer: { "@type": "Organization", name: event.brand, url: event.website.url },
  image: [siteUrl ? new URL(ogImage.url, siteUrl).href : ogImage.url],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-MY"
      className={figtree.variable}
      // After the launch the server renders the after state, so it holds without JS too
      data-phase={event.launchOver ? "after" : undefined}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: headScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
