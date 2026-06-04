import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Release } from '@/data/music';

export function MusicGrid({ releases }: { releases: Release[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {releases.map((release) => (
        <article key={release.title} className="group overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel">
          <div className="relative aspect-square overflow-hidden bg-black">
            {release.cover && <Image src={release.cover} alt={`${release.title} cover art`} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-105" />}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
            {release.status && <span className="absolute left-4 top-4 rounded-full bg-ember px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-ink sm:tracking-[0.2em]">{release.status}</span>}
          </div>
          <div className="p-5">
            <p className="text-xs font-black uppercase tracking-[0.18em] text-smoke/40 sm:tracking-[0.24em]">{release.type} {release.year ? `• ${release.year}` : ''}</p>
            <h3 className="mt-2 text-2xl font-black uppercase text-smoke">{release.title}</h3>
            {release.highlight && <p className="mt-2 text-sm text-smoke/60">{release.highlight}</p>}
            <div className="mt-5 flex flex-wrap gap-2">
              {release.links.length ? release.links.map((link) => (
                <Link key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/70 transition hover:border-ember hover:text-ember sm:text-xs sm:tracking-[0.18em]">
                  {link.label} <ArrowUpRight size={14} />
                </Link>
              )) : <span className="rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/45 sm:text-xs sm:tracking-[0.18em]">Coming soon</span>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
