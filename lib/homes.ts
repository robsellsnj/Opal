/**
 * Published homes for the Aruba Rentals brand.
 * Opal is the only live home today. A second Noord villa can be added here
 * as another entry, with its own page under app/<slug>/page.tsx.
 * When a second home is published, switch app/page.tsx to a brand index
 * that lists every home in this catalog.
 */
export type HomeSummary = {
  slug: string;
  name: string;
  location: string;
  summary: string;
  href: string;
};

export const homes: HomeSummary[] = [
  {
    slug: "opal",
    name: "Opal Villa",
    location: "Noord, Aruba",
    summary: "3 bedrooms, private pool, rooftop ocean views. Sleeps 6.",
    href: "/opal",
  },
];
