import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/Section';
import { artistCopy, siteConfig } from '@/data/site';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'About',
  description: 'Learn the ENVY CAINE story, official artist background, brand language, and the world behind the music and Finesstional.',
  path: '/about',
  image: '/assets/artist/envy-thatford-ave.webp'
});

export default function AboutPage() {
  return (
    <div className="pt-24">
      <Section eyebrow="About" title="The ENVY CAINE story">
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <div className="space-y-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-white/10 bg-black shadow-steel">
              <Image src="/assets/artist/envy-thatford-ave.webp" alt="ENVY CAINE portrait" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover opacity-82" />
            </div>
            <div className="grid grid-cols-2 gap-5">
              <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-black">
                <Image src="/assets/artist/envy-studio-situation.webp" alt="ENVY CAINE studio" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover opacity-78" />
              </div>
              <div className="relative aspect-square overflow-hidden rounded-lg border border-white/10 bg-black">
                <Image src="/assets/artist/envy-portrait.webp" alt="ENVY CAINE artist portrait" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover opacity-78" />
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <p className="text-lg leading-8 text-smoke/70">{artistCopy.shortBio}</p>
            <div className="mt-7 space-y-6">
              {artistCopy.longBio.map((paragraph) => <p key={paragraph} className="leading-8 text-smoke/62">{paragraph}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={artistCopy.storyVideo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink hover:bg-ember sm:text-xs sm:tracking-[0.2em]">
                Watch story <ArrowUpRight size={15} />
              </Link>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/65 hover:border-ember hover:text-ember sm:text-xs sm:tracking-[0.2em]">
                Contact team <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </Section>
      <Section eyebrow="Language" title="Brand phrases" className="pt-0">
        <div className="flex flex-wrap gap-3">
          {siteConfig.words.map((word) => <span key={word} className="rounded-full border border-white/10 bg-white/[.03] px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/65 sm:text-xs sm:tracking-[0.2em]">{word}</span>)}
        </div>
      </Section>
    </div>
  );
}
