import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FireHero } from '@/components/FireHero';
import { FeatureBand } from '@/components/FeatureBand';
import { Section } from '@/components/Section';
import { MusicGrid } from '@/components/MusicGrid';
import { VideoGrid } from '@/components/VideoGrid';
import { MerchDropCard } from '@/components/MerchDropCard';
import { UpdateCard } from '@/components/UpdateCard';
import { BrandMarquee } from '@/components/BrandMarquee';
import { SocialLinks } from '@/components/SocialLinks';
import { HomeSpotlights } from '@/components/HomeSpotlights';
import { Reveal } from '@/components/Reveal';
import { artistCopy } from '@/data/site';
import { releases } from '@/data/music';
import { featuredVideos } from '@/data/videos';
import { products, brandCopy } from '@/data/merch';
import { updates } from '@/data/updates';
import { createHomeMetadata } from '@/lib/seo';

export const metadata = createHomeMetadata();

export default function HomePage() {
  return (
    <>
      <FireHero />
      <Reveal>
        <FeatureBand />
      </Reveal>
      <BrandMarquee />

      <Reveal>
        <HomeSpotlights />
      </Reveal>

      <Reveal>
        <Section eyebrow="Music" title="Essential records and current releases">
          <MusicGrid releases={releases.slice(0, 4)} />
          <div className="mt-8">
            <Link href="/music" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/70 transition hover:border-ember hover:text-ember sm:text-xs sm:tracking-[0.2em]">
              Open music <ArrowUpRight size={15} />
            </Link>
          </div>
        </Section>
      </Reveal>

      <Reveal>
        <Section eyebrow="Videos" title="Official videos and freestyle visuals" className="pt-6">
          <VideoGrid videos={featuredVideos} limit={6} />
        </Section>
      </Reveal>

      <Reveal>
        <Section eyebrow="Finesstional" title={brandCopy.slogan} className="pt-6">
          <MerchDropCard product={products[0]} large />
        </Section>
      </Reveal>

      <Reveal>
        <section className="relative overflow-hidden border-y border-white/10 bg-black py-20">
          <div className="absolute inset-0 opacity-25 [background-image:url('/assets/generated/brand-grid-texture.png')]" />
          <div className="relative mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:px-10">
            <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-coal shadow-steel">
              <Image src="/assets/artist/envy-thatford-ave.webp" alt="ENVY CAINE artist image on Thatford Avenue" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover opacity-78" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-ember sm:tracking-[0.3em]">About</p>
              <h2 className="mt-3 text-4xl font-black uppercase text-smoke sm:text-6xl">Built Around The Music</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-smoke/68">{artistCopy.shortBio}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/about" className="rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink sm:text-xs sm:tracking-[0.2em]">Read about</Link>
                <Link href={artistCopy.storyVideo} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/65 hover:border-ember hover:text-ember sm:text-xs sm:tracking-[0.2em]">Watch story</Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <Section eyebrow="Updates" title="Verified drops, releases, and announcements" className="pb-10">
          <div className="grid gap-5 md:grid-cols-3">
            {updates.slice(0, 3).map((update) => <UpdateCard key={update.slug} update={update} />)}
          </div>
        </Section>
      </Reveal>

      <Reveal>
        <Section eyebrow="Connect" title="Follow the verified pages" className="pt-4">
          <SocialLinks />
        </Section>
      </Reveal>
    </>
  );
}
