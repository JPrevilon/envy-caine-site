import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function FeatureBand() {
  const features = [
    { k: 'Newest', v: 'Marathon', href: 'https://www.youtube.com/watch?v=sqXzhfGaKuI' },
    { k: 'Biggest', v: 'Talkin Spicy', href: 'https://www.youtube.com/watch?v=BZjl4B1VIvE' },
    { k: 'Video', v: 'Target Practice', href: 'https://youtu.be/WbMknL1MB_M?si=f2Fi8OQs2rlyE7Rs' },
    { k: 'Brand', v: 'Finesstional', href: '/merch' }
  ];
  return (
    <div className="border-y border-white/10 bg-black">
      <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-5 sm:px-8 md:grid-cols-4 md:divide-x md:divide-y-0 lg:px-10">
        {features.map((item) => (
          <Link key={item.v} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined} className="group flex items-center justify-between gap-5 py-6 md:px-5">
            <span>
              <span className="block text-xs font-black uppercase tracking-[0.18em] text-ember sm:tracking-[0.24em]">{item.k}</span>
              <span className="mt-1 block text-xl font-black uppercase text-smoke">{item.v}</span>
            </span>
            <ArrowUpRight className="text-smoke/35 transition group-hover:text-ember" />
          </Link>
        ))}
      </div>
    </div>
  );
}
