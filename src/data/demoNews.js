export const DEMO_ARTICLES = [
  {
    title: "Global Semiconductor Supply Chains Shift Toward Regional Fabrication Hubs",
    description:
      "Chipmakers and equipment suppliers are accelerating multi-billion-dollar investments across North America, Europe, and Asia to build resilient domestic manufacturing capacity.",
    url: "https://example.com/articles/semiconductor-supply-chains",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-13T14:30:00Z",
    source: { name: "Global Tech Chronicle", url: "https://example.com" },
    category: "technology",
    country: "us",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Central Banks Signal Data-Dependent Path as Core Inflation Stabilizes",
    description:
      "Monetary policymakers emphasized cautious rate adjustments heading into the new fiscal quarter while labor market indicators remain steady across major economies.",
    url: "https://example.com/articles/central-banks-inflation-outlook",
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-13T12:15:00Z",
    source: { name: "Financial Ledger", url: "https://example.com" },
    category: "business",
    country: "us",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Next-Generation Grid Storage Batteries Pass Long-Duration Utility Trials",
    description:
      "Iron-air and sodium-ion battery installations demonstrated 100-hour discharge reliability in winter stress tests, offering utilities a lower-cost alternative for renewable firming.",
    url: "https://example.com/articles/grid-storage-battery-trials",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-13T10:05:00Z",
    source: { name: "Science & Energy Review", url: "https://example.com" },
    category: "science",
    country: "gb",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Clinical Researchers Report Progress in Targeted mRNA Cardiovascular Therapies",
    description:
      "Early-stage clinical trial data suggests lipid-nanoparticle therapies can reduce arterial inflammation markers with a single annual dose.",
    url: "https://example.com/articles/mrna-cardiovascular-research",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-12T19:45:00Z",
    source: { name: "Medical Herald", url: "https://example.com" },
    category: "health",
    country: "us",
    lang: "en",
    isDemo: true,
  },
  {
    title: "International Maritime Accord Establishes New Arctic Shipping Safety Rules",
    description:
      "Delegations from 28 nations ratified updated environmental monitoring and ice-class hull standards for polar commercial corridors.",
    url: "https://example.com/articles/arctic-shipping-accord",
    image:
      "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-12T16:20:00Z",
    source: { name: "World Affairs Dispatch", url: "https://example.com" },
    category: "world",
    country: "ca",
    lang: "en",
    isDemo: true,
  },
  {
    title: "High-Speed Rail Modernization Corridor Completes Final Tunnel Breakthrough",
    description:
      "Infrastructure engineers completed the 18-kilometer mountain bore ahead of schedule, cutting intercity passenger rail transit times by nearly forty percent.",
    url: "https://example.com/articles/high-speed-rail-breakthrough",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-12T13:10:00Z",
    source: { name: "National Infrastructure Daily", url: "https://example.com" },
    category: "nation",
    country: "in",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Championship Analytics: How Spatial Tracking Reshaped Modern Football Tactics",
    description:
      "Coaching staffs are combining optical player-tracking feeds with real-time fatigue models to optimize pressing triggers and second-half substitutions.",
    url: "https://example.com/articles/spatial-tracking-football-tactics",
    image:
      "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-12T09:50:00Z",
    source: { name: "The Sporting Press", url: "https://example.com" },
    category: "sports",
    country: "gb",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Independent Film Festivals Embrace Restored 70mm Archival Screenings",
    description:
      "Audiences are turning out in record numbers for analog repertory cinema programs, prompting distributors to strike new photochemical prints.",
    url: "https://example.com/articles/archival-70mm-film-revival",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-11T21:00:00Z",
    source: { name: "Arts & Culture Quarterly", url: "https://example.com" },
    category: "entertainment",
    country: "us",
    lang: "en",
    isDemo: true,
  },
  {
    title: "Open-Source Maintainers Adopt Cryptographic Build Provenance Standards",
    description:
      "Major package registries now verify reproducible build attestations by default to protect downstream software supply chains from tampered artifacts.",
    url: "https://example.com/articles/open-source-build-provenance",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    publishedAt: "2026-12-11T17:30:00Z",
    source: { name: "Systems Engineering Weekly", url: "https://example.com" },
    category: "general",
    country: "us",
    lang: "en",
    isDemo: true,
  },
];

export function getDemoTopHeadlines({ category = "general", country = "", lang = "" } = {}) {
  const byCategory =
    category && category !== "general"
      ? DEMO_ARTICLES.filter((item) => item.category === category)
      : DEMO_ARTICLES;

  const pool = byCategory.length > 0 ? byCategory : DEMO_ARTICLES;

  const filtered = pool.filter((item) => {
    const countryMatch = !country || item.country === country;
    const langMatch = !lang || item.lang === lang;
    return countryMatch && langMatch;
  });

  const finalArticles = filtered.length > 0 ? filtered : pool;

  return {
    articles: finalArticles,
    totalArticles: finalArticles.length,
    isDemo: true,
  };
}

export function searchDemoArticles({ query = "", page = 1, pageSize = 6 } = {}) {
  const term = query.trim().toLowerCase();
  const matched = term
    ? DEMO_ARTICLES.filter(
        (item) =>
          item.title.toLowerCase().includes(term) ||
          item.description.toLowerCase().includes(term) ||
          item.source.name.toLowerCase().includes(term)
      )
    : DEMO_ARTICLES;

  const end = page * pageSize;
  const sliced = matched.slice(0, end);

  return {
    articles: sliced,
    totalArticles: matched.length,
    hasMore: end < matched.length,
    isDemo: true,
  };
}