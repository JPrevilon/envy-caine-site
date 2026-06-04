import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { youtubeThumb } from '@/lib/utils';
import type { Video } from '@/data/videos';

export function VideoGrid({ videos, limit }: { videos: Video[]; limit?: number }) {
  const items = typeof limit === 'number' ? videos.slice(0, limit) : videos;
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {items.map((video) => {
        const thumb = video.localThumb || youtubeThumb(video.videoId);
        return (
          <Link key={`${video.videoId}-${video.title}`} href={video.url} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel">
            <div className="relative aspect-video overflow-hidden bg-black">
              <Image src={thumb} alt={`${video.title} video thumbnail`} fill sizes="(min-width: 1280px) 31vw, (min-width: 768px) 50vw, 100vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-105" unoptimized={thumb.startsWith('http')} />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
              <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/60 text-smoke backdrop-blur transition group-hover:scale-110 group-hover:bg-ember group-hover:text-ink">
                <Play fill="currentColor" />
              </span>
              {video.tag && <span className="absolute left-4 top-4 right-4 w-fit max-w-[calc(100%-2rem)] rounded-full bg-black/70 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-ember backdrop-blur sm:tracking-[0.18em]">{video.tag}</span>}
            </div>
            <div className="p-5">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-smoke/35 sm:tracking-[0.24em]">ENVY CAINE Visual</p>
              <h3 className="mt-2 text-2xl font-black uppercase text-smoke">{video.title}</h3>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
