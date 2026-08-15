import type { Metadata } from "next";
import "../styles.css";

export const metadata: Metadata = {
  title: {
    default: "The Bulk Bag Man — Aggregates Delivered, East Tilbury",
    template: "%s | The Bulk Bag Man",
  },
  description:
    "Soil, stone, ballast, sand, MOT Type 1 and bark delivered same day across East Tilbury. Free delivery within 10 miles. Muck away too.",
  authors: [{ name: "The Bulk Bag Man" }],
  openGraph: {
    title: "The Bulk Bag Man — Aggregates Delivered",
    description:
      "Same day aggregate delivery and muck away across East Tilbury and South Essex.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png" },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "The Bulk Bag Man",
  telephone: "+447730196907",
  areaServed: "East Tilbury, Essex",
  description: "Building aggregates delivered and muck away across East Tilbury.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Barlow:wght@400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
