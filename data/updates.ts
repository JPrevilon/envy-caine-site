export const updateCategories = ['Music', 'Videos', 'Finesstional', 'Shows', 'Press'] as const;

export type UpdateCategory = (typeof updateCategories)[number];

export type Update = {
  title: string;
  slug: string;
  category: UpdateCategory;
  date: string;
  excerpt: string;
  body: string[];
  image: string;
  featured: boolean;
};

export const updates: Update[] = [
  {
    title: 'Marathon leads the current rollout',
    slug: 'marathon-current-rollout',
    category: 'Music',
    date: '2026-06-03',
    excerpt: 'The newest ENVY CAINE release sets the pace for the next run of music, visuals, and official updates.',
    body: [
      'Marathon is the current focus in the ENVY CAINE rollout, bringing the newest release into the center of the official site experience.',
      'The record keeps the momentum around disciplined work, sharp visuals, and the Forever Situated world.',
      'Watch the official video through the music or videos page, and check back here for verified release notes as the rollout continues.'
    ],
    image: '/assets/generated/hero-fire-embers.png',
    featured: true
  },
  {
    title: 'Target Practice remains an essential visual',
    slug: 'target-practice-essential-visual',
    category: 'Videos',
    date: '2026-06-02',
    excerpt: 'A core video entry in the official archive, highlighted for its cinematic energy and fan recognition.',
    body: [
      'Target Practice is treated as an essential ENVY CAINE visual and remains one of the anchor pieces in the video archive.',
      'The record and video carry the same focused tone as the rest of the catalog: direct, cinematic, and built around the music.',
      'Use the videos page for the official watch link and future visual updates.'
    ],
    image: '/assets/artist/envy-thatford-ave.webp',
    featured: false
  },
  {
    title: 'Finesstional Mission Complete tee preview',
    slug: 'finesstional-mission-complete-preview',
    category: 'Finesstional',
    date: '2026-06-01',
    excerpt: 'The first Finesstional product preview is presented as coming soon with checkout intentionally disabled.',
    body: [
      'The FINESSTIONAL "Mission Complete" Tee is the first product preview for the drop hub.',
      'The black tee features a distressed white front logo, oversized distressed back graphic, and DTF print direction for sampling.',
      'Checkout stays disabled until price, sizes, inventory, shipping rules, refund policy, payment provider, and tax setup are final.'
    ],
    image: '/assets/merch/finesstional-mission-complete-tee.webp',
    featured: true
  },
  {
    title: 'Karate is marked as upcoming',
    slug: 'karate-upcoming-release',
    category: 'Music',
    date: '2026-05-31',
    excerpt: 'Karate is held as an upcoming release so the site can point to what is next without announcing unconfirmed details.',
    body: [
      'Karate is listed as an upcoming ENVY CAINE release and should stay in teaser mode until the official date, artwork, and links are confirmed.',
      'The update feed will carry the final release note when the details are approved.',
      'Until then, the wording stays neutral and focused on the music rollout.'
    ],
    image: '/assets/artist/envy-studio-situation.webp',
    featured: false
  }
];

export const featuredUpdates = updates.filter((update) => update.featured);

export function getUpdateBySlug(slug: string) {
  return updates.find((update) => update.slug === slug);
}

export function getUpdatesByCategory(category: UpdateCategory) {
  return updates.filter((update) => update.category === category);
}

export function formatUpdateDate(date: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(`${date}T00:00:00`));
}

export const updatesCmsNotes = [
  'V1 reads from data/updates.ts so editorial changes stay simple.',
  'Keep slugs unique and URL-safe. Sanity should use the same slug value when connected.',
  'Body is stored as paragraph strings now; future Sanity Portable Text can map into the same detail page layout.',
  'Shows and Press categories are ready even when they have no posts yet.'
];
