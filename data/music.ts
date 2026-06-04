export type ReleaseBadge = 'Featured' | 'Latest' | 'Essential' | 'Upcoming';

export type Release = {
  title: string;
  type: 'Single' | 'EP' | 'Album' | 'Upcoming';
  status?: string;
  badges?: ReleaseBadge[];
  highlight?: string;
  description?: string;
  year?: string;
  cover?: string;
  links: { label: string; href: string }[];
};

export const releases: Release[] = [
  {
    title: 'Marathon',
    type: 'Single',
    status: 'Newest Release',
    badges: ['Latest', 'Featured'],
    highlight: 'Envy Caine x Cash0 Swervinn',
    description: 'The current lead release, centered in the rollout with the official visual one click away.',
    year: 'Now',
    cover: '/assets/generated/og-home.png',
    links: [{ label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=sqXzhfGaKuI' }]
  },
  {
    title: 'Talkin Spicy',
    type: 'Single',
    status: 'Biggest Song',
    badges: ['Essential', 'Featured'],
    description: 'A core ENVY CAINE record with lasting fan recognition.',
    year: 'Featured',
    cover: '/assets/artist/envy-portrait.webp',
    links: [{ label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=BZjl4B1VIvE' }]
  },
  {
    title: 'Target Practice',
    type: 'Single',
    status: 'Best Music Video',
    badges: ['Essential', 'Featured'],
    description: 'A precise visual statement from the official catalog.',
    year: 'Featured',
    cover: '/assets/artist/envy-thatford-ave.webp',
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/WbMknL1MB_M?si=f2Fi8OQs2rlyE7Rs' }]
  },
  {
    title: 'FOREVER SITUATED 2',
    type: 'EP',
    status: 'Essential Project',
    badges: ['Essential'],
    description: 'An essential project in the FOREVER SITUATED run.',
    year: 'Catalog',
    cover: '/assets/artist/envy-studio-situation.webp',
    links: [{ label: 'Stream on Spotify', href: 'https://open.spotify.com/album/3r1G8GJMlwI5mKlME8m90U' }]
  },
  {
    title: 'Karate',
    type: 'Upcoming',
    status: 'Upcoming Release',
    badges: ['Upcoming'],
    description: 'Held in teaser mode until the official date, artwork, and links are confirmed.',
    year: 'Soon',
    cover: '/assets/logo/ec-mark.png',
    links: []
  }
];

export const priorityTracks: Release[] = [
  releases[0],
  releases[1],
  releases[2],
  {
    title: 'On The Radar Freestyle',
    type: 'Single',
    status: 'Featured Freestyle',
    badges: ['Featured'],
    description: 'A featured freestyle visual from the official YouTube catalog.',
    year: 'Featured',
    cover: '/assets/video-thumbnails/on-the-radar-freestyle.webp',
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/7C79C76-mFo?si=u_qJLyqmb5mkjby0' }]
  },
  {
    title: 'Never Had',
    type: 'Single',
    status: 'Featured Video',
    badges: ['Featured'],
    description: 'A catalog visual with direct access to the official YouTube watch page.',
    year: 'Catalog',
    cover: '/assets/artist/envy-lifestyle-car.webp',
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/oaBGr2rddjc?si=2ks5Aus3Sro3YS1w' }]
  },
  {
    title: 'Bankroll',
    type: 'Single',
    status: 'Featured Video',
    badges: ['Featured'],
    description: 'A featured visual from the ENVY CAINE YouTube archive.',
    year: 'Catalog',
    cover: '/assets/generated/hero-fire-embers.png',
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/jG3enShZiC4?si=YH17rQtc-B-SDfNQ' }]
  },
  {
    title: 'Situations',
    type: 'Single',
    status: 'Catalog Visual',
    badges: ['Essential'],
    description: 'A catalog visual tied to the Situation Gang language and routed to YouTube.',
    year: 'Catalog',
    cover: '/assets/artist/envy-thatford-ave.webp',
    links: [{ label: 'Watch on YouTube', href: 'https://youtu.be/3VN8J_TYaQ8?si=HdHJW9CwYa8si_9G' }]
  },
  releases[4]
];

export const streamingLinks = [
  { label: 'Spotify', href: 'https://open.spotify.com/artist/6JTGVTeIMHOhhqoM2e4mwW' },
  { label: 'Apple Music', href: 'https://music.apple.com/gh/artist/envy-caine/1296025824' },
  { label: 'SoundCloud', href: 'https://soundcloud.com/envy-caine-483370453' },
  { label: 'Audiomack', href: 'https://audiomack.com/envy-caine' },
  { label: 'Tidal', href: 'https://tidal.com/artist/9188330' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCw9no6TlDStixPkBWr5WdAg' }
];
