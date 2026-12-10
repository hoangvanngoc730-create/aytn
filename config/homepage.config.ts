/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["cruise","review"],
    guides: ["travel","guide","holiday"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Cruise Reviews & Holiday Deals',
    heroFallbackDescription: 'Independent cruise reviews, holiday deals and travel planning guides.',
    heroCtaText: 'Read The Review',

    featuredEyebrow: 'Featured',
    featuredTitle: 'Featured Voyages',

    destinationsEyebrow: 'At Sea',
    destinationsTitle: 'Cruise Line Reviews',
    destinationsSubtitle: 'Ships, lines and itineraries reviewed side by side',

    guidesEyebrow: 'Plan',
    guidesTitle: 'Travel Planning Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Travel Articles',

    emptyStateTitle: 'Charting Your Course',
    emptyStateDescription: 'Our editors are preparing cruise reviews and holiday guides. Check back soon.',

    newsletterTitle: 'Sail Smarter, Pay Less',
    newsletterDescription: 'Cruise deals, itinerary ideas and planning tips delivered fortnightly',
  },
};
