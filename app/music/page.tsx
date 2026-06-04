import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Disc3, Flame, Headphones, Radio } from 'lucide-react';
import { Section } from '@/components/Section';
import { priorityTracks, releases, streamingLinks } from '@/data/music';
import type { Release, ReleaseBadge } from '@/data/music';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Music',
  description: 'Stream ENVY CAINE releases, priority tracks, FOREVER SITUATED 2, Marathon, Talkin Spicy, Target Practice, and upcoming music.',
  path: '/music'
});

const badgeStyles: Record<ReleaseBadge, string> = {
  Featured: 'border-white/15 bg-white/[.06] text-smoke',
  Latest: 'border-ember/50 bg-ember text-ink',
  Essential: 'border-ember/35 bg-ember/10 text-ember',
  Upcoming: 'border-white/10 bg-black/70 text-smoke/55'
};

export default function MusicPage() {
  const foreverSituated = releases.find((release) => release.title === 'FOREVER SITUATED 2') ?? releases[3];

  return (
    <div className="pt-24">
      <Section eyebrow="Music" title="Records, projects, and official streaming">
        <FeaturedProject release={foreverSituated} />
      </Section>

      <Section eyebrow="Priority Songs" title="Latest, essential, featured, and upcoming" className="pt-0">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {priorityTracks.map((release) => (
            <ReleaseCard key={release.title} release={release} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Stream" title="Official music pages" className="pt-0">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {streamingLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[.035] px-5 py-4 text-smoke/72 shadow-steel transition hover:border-ember/55 hover:bg-ember/10 hover:text-ember"
            >
              <span className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.16em]">
                <Headphones size={16} /> {link.label}
              </span>
              <ArrowUpRight className="opacity-45 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" size={16} />
            </Link>
          ))}
        </div>
      </Section>
    </div>
  );
}

function FeaturedProject({ release }: { release: Release }) {
  const primaryLink = release.links[0];

  return (
    <article className="relative overflow-hidden rounded-lg border border-white/10 bg-black shadow-steel">
      <div className="absolute inset-0">
        <Image src={release.cover ?? '/assets/generated/og-home.png'} alt={`${release.title} atmospheric cover art background`} fill sizes="100vw" className="object-cover opacity-28 blur-sm saturate-125" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,78,18,.18),transparent_28%),linear-gradient(90deg,#050505_0%,rgba(5,5,5,.82)_48%,rgba(5,5,5,.5)_100%)]" />
      </div>
      <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[.8fr_1.2fr] lg:p-10">
        <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-white/10 bg-coal">
          <Image src={release.cover ?? '/assets/generated/og-home.png'} alt={`${release.title} cover art`} fill sizes="(min-width: 1024px) 32vw, 100vw" className="object-cover opacity-82" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        </div>
        <div className="flex flex-col justify-center">
          <div className="mb-5 flex flex-wrap gap-2">
            <Badge label="Essential" />
            <Badge label="Featured" />
          </div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-ember">Featured Release</p>
          <h1 className="mt-3 break-words text-4xl font-black uppercase leading-none text-smoke sm:text-7xl">{release.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-smoke/68">{release.description}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {primaryLink ? (
              <Link href={primaryLink.href} target="_blank" rel="noreferrer" className="group inline-flex min-h-12 w-full max-w-full items-center justify-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink transition hover:bg-ember sm:w-auto sm:text-xs">
                <Disc3 size={16} /> {primaryLink.label}
              </Link>
            ) : (
              <span className="inline-flex min-h-12 w-full max-w-full items-center justify-center rounded-full border border-white/10 px-5 py-3 text-center text-[11px] font-black uppercase tracking-[0.14em] text-smoke/45 sm:w-auto sm:text-xs">Stream link coming soon</span>
            )}
            <Link href="/videos" className="inline-flex min-h-12 w-full max-w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/68 transition hover:border-ember hover:text-ember sm:w-auto sm:text-xs">
              Visuals <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function ReleaseCard({ release }: { release: Release }) {
  const links = release.links.filter((link) => Boolean(link.href));

  return (
    <article className="group overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel transition hover:border-ember/35">
      <div className="relative aspect-square overflow-hidden bg-black">
        <Image src={release.cover ?? '/assets/generated/og-home.png'} alt={`${release.title} cover art`} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover opacity-74 transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {(release.badges ?? []).map((badge) => <Badge key={badge} label={badge} />)}
        </div>
      </div>
      <div className="p-5">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-smoke/35">{release.type} {release.year ? ` / ${release.year}` : ''}</p>
        <h2 className="mt-2 break-words text-2xl font-black uppercase leading-tight text-smoke">{release.title}</h2>
        {release.description && <p className="mt-3 min-h-14 text-sm leading-6 text-smoke/58">{release.description}</p>}
        <div className="mt-5 flex flex-wrap gap-2">
          {links.length ? links.map((link) => (
            <Link key={link.href} href={link.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.13em] text-smoke/70 transition hover:border-ember hover:text-ember">
              {link.label} <ArrowUpRight size={13} />
            </Link>
          )) : (
            <span className="inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.13em] text-smoke/42">
              <Radio size={13} /> Announcement pending
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

function Badge({ label }: { label: ReleaseBadge }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] ${badgeStyles[label]}`}>
      {label === 'Latest' && <Flame size={12} />}
      {label}
    </span>
  );
}
