import Link from 'next/link';
import { ArrowUpRight, Clapperboard, Play } from 'lucide-react';
import { Section } from '@/components/Section';
import { YouTubeVideoCard } from '@/components/YouTubeVideoCard';
import { curatedVideoLinks, featuredVideos, youtubeChannel } from '@/data/videos';
import type { Video } from '@/data/videos';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Videos',
  description: 'Watch official ENVY CAINE videos, freestyles, YouTube archive entries, Marathon, Talkin Spicy, Target Practice, and On The Radar Freestyle.',
  path: '/videos'
});

const featuredTitles = ['Marathon', 'Talkin Spicy', 'Target Practice', 'On The Radar Freestyle'];
const isVideo = (video: Video | undefined): video is Video => Boolean(video);

export default function VideosPage() {
  const featuredRow = featuredTitles
    .map((title) => featuredVideos.find((video) => video.title === title))
    .filter(isVideo);
  const featuredIds = new Set(featuredRow.map((video) => video.videoId));
  const archiveVideos = curatedVideoLinks.filter((video) => !featuredIds.has(video.videoId));

  return (
    <div className="pt-24">
      <Section eyebrow="Videos" title="Official videos, freestyles, and YouTube archive">
        <div className="relative mb-10 overflow-hidden rounded-lg border border-white/10 bg-black p-6 shadow-steel sm:p-8">
          <div className="absolute inset-0 opacity-30 [background-image:url('/assets/generated/brand-grid-texture.png')] [background-size:760px_auto]" />
          <div className="absolute right-0 top-0 h-56 w-56 translate-x-10 -translate-y-10 rounded-full bg-ember/10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-ember">
                <Clapperboard size={16} /> Featured Row
              </p>
              <h1 className="mt-3 max-w-4xl text-3xl font-black uppercase leading-none text-smoke sm:text-6xl">Lead visuals and official motion</h1>
              <p className="mt-5 max-w-2xl leading-8 text-smoke/62">Click a thumbnail to load the silent YouTube embed in place, or use the fallback button to open the full watch page.</p>
            </div>
            <Link href={youtubeChannel} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink transition hover:bg-ember sm:w-fit sm:text-xs">
              <Play size={15} fill="currentColor" /> Open Channel <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-4">
          {featuredRow.map((video) => (
            <YouTubeVideoCard key={`${video.videoId}-${video.title}`} video={video} featured />
          ))}
        </div>
      </Section>

      <Section eyebrow="Archive" title="More YouTube visuals from the data file" className="pt-0">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {archiveVideos.map((video) => (
            <YouTubeVideoCard key={`${video.videoId}-${video.title}`} video={video} />
          ))}
        </div>
      </Section>
    </div>
  );
}
