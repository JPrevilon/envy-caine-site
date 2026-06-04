export type Product = {
  title: string;
  brand: string;
  status: 'Coming Soon' | 'Available' | 'Sold Out';
  price?: string;
  image: string;
  slogan: string;
  description: string;
  specs: string[];
  sizes: string[];
  checkoutUrl?: string;
  details?: string[];
};

export type CommerceConfig = {
  enabled: false;
  checkoutMode: 'disabled';
  provider: 'shopify' | 'stripe' | null;
  productHandle: string | null;
  checkoutUrl: string | null;
  launchRequirements: string[];
};

export const brandCopy = {
  name: 'FINESSTIONAL',
  slogan: 'NO CRUMB LEFT BEHIND',
  description:
    'Finesstional is a streetwear label built around intent, discipline, and completion. Every drop is designed to finish what it starts - no shortcuts, no waste, no crumbs left behind.',
  makingOf: 'https://www.instagram.com/reel/DM3NgnuxZY2/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA=='
};

export const commerceConfig: CommerceConfig = {
  enabled: false,
  checkoutMode: 'disabled',
  provider: null,
  productHandle: null,
  checkoutUrl: null,
  launchRequirements: [
    'price',
    'sizes',
    'inventory',
    'shipping rules',
    'refund policy',
    'payment provider',
    'tax setup'
  ]
};

export const products: Product[] = [
  {
    title: 'Mission Complete Tee',
    brand: 'FINESSTIONAL',
    status: 'Coming Soon',
    image: '/assets/merch/finesstional-mission-complete-tee.webp',
    slogan: 'NO CRUMB LEFT BEHIND',
    description:
      'A black streetwear tee with distressed white front and back graphics. Built with intent, finished with discipline, and kept in coming-soon mode until launch details are final.',
    specs: ['Black tee', 'Distressed white front logo', 'Oversized distressed back graphic', 'DTF print direction', 'Coming soon status'],
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    details: [
      'Black tee base',
      'Distressed white front logo',
      'Oversized distressed back graphic',
      'DTF print direction prepared for sampling',
      'Coming soon status until launch details are approved'
    ]
  }
];
