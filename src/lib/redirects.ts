export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: true;
}

/**
 * Approved legacy URL -> Next.js App Router 301 redirect map (ADR-009).
 * Covers all 9 static HTML pages, 6 legacy room .aspx pages,
 * 14 blog .aspx articles, and 2 legal .aspx pages.
 */
export const LEGACY_REDIRECTS: LegacyRedirect[] = [
  // Static HTML pages
  { source: '/index.html', destination: '/', permanent: true },
  { source: '/default.html', destination: '/', permanent: true },
  {
    source: '/accommodations.html',
    destination: '/bodhgaya/accommodations',
    permanent: true,
  },
  {
    source: '/banquet-halls.html',
    destination: '/bodhgaya/banquet-halls',
    permanent: true,
  },
  {
    source: '/event-venue.html',
    destination: '/bodhgaya/event-venue',
    permanent: true,
  },
  { source: '/dining.html', destination: '/bodhgaya/dining', permanent: true },
  { source: '/gallery.html', destination: '/bodhgaya/gallery', permanent: true },
  { source: '/blog.html', destination: '/blog', permanent: true },
  { source: '/contact.html', destination: '/contact', permanent: true },

  // Legacy ASP.NET room detail pages
  {
    source: '/sambodhi-retreat-bodhgaya-green-cave-cottages.aspx',
    destination: '/bodhgaya/accommodations/green-cave-cottages',
    permanent: true,
  },
  {
    source: '/sambodhi-retreat-bodhgaya-pyramid-cottage.aspx',
    destination: '/bodhgaya/accommodations/pyramid-cottage',
    permanent: true,
  },
  {
    source: '/sambodhi-retreat-bodhgaya-igloo-house.aspx',
    destination: '/bodhgaya/accommodations/igloo-house',
    permanent: true,
  },
  {
    source: '/sambodhi-retreat-bodhgaya-woodland-cottages.aspx',
    destination: '/bodhgaya/accommodations/woodland-cottages',
    permanent: true,
  },
  {
    source: '/sambodhi-retreat-bodhgaya-timber-cottages.aspx',
    destination: '/bodhgaya/accommodations/timber-cottages',
    permanent: true,
  },
  {
    source: '/sambodhi-retreat-bodhgaya-buddha-facing.aspx',
    destination: '/bodhgaya/accommodations/buddha-facing-rooms',
    permanent: true,
  },

  // Legacy ASP.NET blog articles (14)
  {
    source: '/Top-7-Organic-Foods-in-Sambodhi-Retreat.aspx',
    destination: '/blog/top-7-organic-foods-in-sambodhi-retreat',
    permanent: true,
  },
  {
    source: '/Top-5-Places-to-Visit-this-Spring-in-Bodh-Gaya.aspx',
    destination: '/blog/top-5-places-to-visit-this-spring-in-bodh-gaya',
    permanent: true,
  },
  {
    source: '/Hotels-in-Bodhgaya-Bihar-Bodh-gayasambodhi-resort.aspx',
    destination: '/blog/celebrate-holi-with-family-in-bodhgaya',
    permanent: true,
  },
  {
    source:
      '/Top-3-Family-Events-Organized-in-the-Best-Luxury-Family-Hotels-in-Bodhgaya-Bihar.aspx',
    destination: '/blog/top-3-family-events-in-bodhgaya',
    permanent: true,
  },
  {
    source:
      '/What-Kind-of-Activities-Can-Guests-Enjoy-in-Top-Luxury-Resorts-in-Bodh-Gaya-Bihar.aspx',
    destination: '/blog/activities-in-luxury-resorts-bodh-gaya',
    permanent: true,
  },
  {
    source:
      '/One-Night-Stay-in-A-Luxury-Hotel-in-Bodh-Gaya-Bihar-5-Useful-Amenities-Couples-Can-Enjoy.aspx',
    destination: '/blog/one-night-stay-couples-amenities-bodh-gaya',
    permanent: true,
  },
  {
    source:
      '/What-Kind-Of-Rooms-Are-Available-for-One-Night-Stay-for-Couples-Near-Bodhgaya-Bihar.aspx',
    destination: '/blog/rooms-for-one-night-stay-couples-bodhgaya',
    permanent: true,
  },
  {
    source:
      '/Top-Facilities-to-avail-in-the-Best-Luxury-Resort-for-Wedding-Anniversary-in-Bihar.aspx',
    destination: '/blog/top-facilities-wedding-anniversary-bihar',
    permanent: true,
  },
  {
    source:
      '/What-Can-You-Expect-At-The-Top-Luxury-Hotels-For-Couples-In-Bodhgaya-Bihar.aspx',
    destination: '/blog/what-to-expect-luxury-hotels-couples-bodhgaya',
    permanent: true,
  },
  {
    source:
      '/Top-Destinations-You-Can-Explore-during-Luxury-Romantic-Trips-near-Bodhgaya-Bihar.aspx',
    destination: '/blog/top-destinations-romantic-trips-near-bodhgaya',
    permanent: true,
  },
  {
    source: '/Unveiling-Gastronomic-Delights.aspx',
    destination: '/blog/unveiling-gastronomic-delights-bodhgaya',
    permanent: true,
  },
  {
    source: '/Discover-Unparalleled-Luxury.aspx',
    destination: '/blog/discover-unparalleled-luxury-anniversary-bodhgaya',
    permanent: true,
  },
  {
    source: '/Recreational-and-Relaxation-Activities.aspx',
    destination: '/blog/recreational-and-relaxation-activities-bodhgaya',
    permanent: true,
  },
  {
    source: '/How-Luxury-Resorts-in-Bodhgaya.aspx',
    destination: '/blog/how-luxury-resorts-in-bodhgaya-make-stay-comfortable',
    permanent: true,
  },

  // Legacy ASP.NET legal pages
  {
    source: '/privacypolicy.aspx',
    destination: '/privacy-policy',
    permanent: true,
  },
  {
    source: '/termsandconditions.aspx',
    destination: '/terms',
    permanent: true,
  },
];
