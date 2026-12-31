import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  applicationName: site.name,
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: "Opal Villa",
  description: site.description,
  url: "https://myopalvilla.com/",
  image: [
    "https://myopalvilla.com/og.jpg",
    "https://myopalvilla.com/images/hero-1600.jpg",
    "https://myopalvilla.com/images/living-wide-1600.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noord",
    addressRegion: "Aruba",
    addressCountry: "AW",
  },
  numberOfBedrooms: 3,
  numberOfBathroomsTotal: 2.5,
  occupancy: {
    "@type": "QuantitativeValue",
    maxValue: 6,
  },
  petsAllowed: false,
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Private pool", value: true },
    { "@type": "LocationFeatureSpecification", name: "Rooftop terrace", value: true },
    { "@type": "LocationFeatureSpecification", name: "Free WiFi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
    { "@type": "LocationFeatureSpecification", name: "Washer and dryer", value: true },
    { "@type": "LocationFeatureSpecification", name: "BBQ grill", value: true },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "10.0",
    bestRating: "10",
    reviewCount: 31,
  },
  brand: {
    "@type": "Brand",
    name: "Aruba Rentals",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <head>
        <meta property="og:title" content="Opal Villa" />
        <meta property="og:description" content={site.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://myopalvilla.com/" />
        <meta property="og:image" content="https://myopalvilla.com/og.jpg" />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Opal Villa" />
        <meta name="twitter:description" content={site.description} />
        <meta name="twitter:image" content="https://myopalvilla.com/og.jpg" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
