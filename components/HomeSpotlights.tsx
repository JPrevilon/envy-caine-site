import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Flame, Play, Shirt, Sparkles } from 'lucide-react';
import { releases } from '@/data/music';
import { featuredVideos } from '@/data/videos';
import { brandCopy, products } from '@/data/merch';
import { youtubeThumb } from '@/lib/utils';

export function HomeSpotlights() {
  const marathon = releases.find((release) => release.title === 'Marathon') ?? releases[0];
  const targetPractice = featuredVideos.find((video) => video.title === 'Target Practice') ?? featuredVideos[0];
  const karate = releases.find((release) => release.title === 'Karate') ?? releases[releases.length - 1];
  const product = products[0];
  const marathonHref = marathon.links[0]?.href ?? '/music';
  const targetThumb = targetPractice.localThumb ?? youtubeThumb(targetPractice.videoId);

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-black py-16 sm:py-20">
      <div className="absolute inset-0 opacity-25 [background-image:url('/assets/generated/brand-grid-texture.png')] [background-size:760px_auto]" />
      <div className="absolute left-1/2 top-0 h-72 w-[72vw] -translate-x-1/2 rounded-full bg-ember/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember sm:tracking-[0.32em]">Featured</p>
          <h2 className="break-words text-2xl font-black uppercase leading-tight tracking-tight text-smoke sm:text-5xl">Current music, lead visuals, and the first drop preview</h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          <Link
            href={marathonHref}
            target={marathonHref.startsWith('http') ? '_blank' : undefined}
            rel={marathonHref.startsWith('http') ? 'noreferrer' : undefined}
            className="group relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-coal shadow-steel lg:col-span-2"
          >
            <Image src={marathon.cover ?? '/assets/generated/og-home.png'} alt="Marathon release artwork" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-ember px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-ink">
                <Flame size={13} /> Featured Release
              </span>
              <h3 className="break-words text-3xl font-black uppercase leading-none text-smoke sm:text-6xl">{marathon.title}</h3>
              <p className="mt-3 max-w-xl text-sm uppercase tracking-[0.18em] text-smoke/48">{marathon.highlight}</p>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke transition group-hover:border-ember group-hover:text-ember sm:text-xs">
                Watch Marathon <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>

          <Link
            href={targetPractice.url}
            target="_blank"
            rel="noreferrer"
            className="group relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-coal shadow-steel lg:col-span-2"
          >
            <Image src={targetThumb} alt="Target Practice video thumbnail" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-72 transition duration-700 group-hover:scale-105" unoptimized={targetThumb.startsWith('http')} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            <span className="absolute left-6 top-6 grid h-16 w-16 place-items-center rounded-full border border-white/15 bg-black/70 text-smoke backdrop-blur transition group-hover:bg-ember group-hover:text-ink">
              <Play fill="currentColor" />
            </span>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-ember">Featured Video</p>
              <h3 className="mt-2 break-words text-3xl font-black uppercase leading-none text-smoke sm:text-6xl">{targetPractice.title}</h3>
              <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[.05] px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke transition group-hover:border-ember group-hover:text-ember sm:text-xs">
                Watch Target Practice <ArrowUpRight size={15} />
              </span>
            </div>
          </Link>

          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[.035] p-6 shadow-steel lg:col-span-2">
            <div className="absolute right-0 top-0 h-48 w-48 translate-x-10 -translate-y-10 rounded-full bg-ember/10 blur-3xl" />
            <div className="relative grid gap-5 sm:grid-cols-[.8fr_1.2fr]">
              <div className="relative min-h-[240px] overflow-hidden rounded-lg border border-white/10 bg-black">
                <Image src={karate.cover ?? '/assets/logo/ec-mark.png'} alt="Karate upcoming release teaser" fill sizes="(min-width: 640px) 18rem, 90vw" className="object-contain p-8 opacity-82" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-ember">Upcoming</p>
                <h3 className="mt-2 text-4xl font-black uppercase leading-none text-smoke">Karate</h3>
                <p className="mt-4 leading-7 text-smoke/62">Karate stays in teaser mode until the official date, artwork, and links are confirmed.</p>
                <Link href="/music" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/65 transition hover:border-ember hover:text-ember sm:text-xs">
                  Open Music <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[.035] p-6 shadow-steel lg:col-span-2">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_40%,rgba(255,255,255,.08),transparent_28%),radial-gradient(circle_at_85%_10%,rgba(255,78,18,.12),transparent_34%)]" />
            <div className="relative grid gap-5 sm:grid-cols-[.85fr_1.15fr]">
              <div className="relative min-h-[260px] overflow-hidden rounded-lg border border-white/10 bg-black">
                <Image src={product.image} alt={`${product.title} black tee mockup`} fill sizes="(min-width: 640px) 18rem, 90vw" className="object-contain p-5" />
              </div>
              <div className="flex flex-col justify-center">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-ember">{brandCopy.name}</p>
                <h3 className="mt-2 text-4xl font-black uppercase leading-none text-smoke">{product.title}</h3>
                <p className="mt-3 text-sm font-black uppercase tracking-[0.16em] text-smoke/45">{brandCopy.slogan}</p>
                <p className="mt-4 leading-7 text-smoke/62">The Mission Complete Tee introduces Finesstional as a focused streetwear drop. Checkout stays closed until launch details are final.</p>
                <Link href="/merch" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-ember/45 bg-ember/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke transition hover:bg-ember hover:text-ink sm:text-xs">
                  <Shirt size={15} /> Preview Drop
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-smoke/35">
          <Sparkles size={14} className="text-ember" /> Silent motion only. Official links open the full records and visuals.
        </div>
      </div>
    </section>
  );
}
