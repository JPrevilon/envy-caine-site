'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Play } from 'lucide-react';
import { useState } from 'react';
import type { Video } from '@/data/videos';
import { cn, youtubeThumb } from '@/lib/utils';

export function YouTubeVideoCard({
  video,
  featured = false
}: {
  video: Video;
  featured?: boolean;
}) {
  const [active, setActive] = useState(false);
  const thumb = video.localThumb || youtubeThumb(video.videoId);
  const embedUrl = `https://www.youtube-nocookie.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`;

  return (
    <article className={cn('group overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel transition hover:border-ember/40', featured ? 'lg:col-span-2' : '')}>
      <div className={cn('relative overflow-hidden bg-black', featured ? 'aspect-video min-h-[280px]' : 'aspect-video')}>
        {active ? (
          <iframe
            title={`${video.title} YouTube embed`}
            src={embedUrl}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        ) : (
          <>
            <Image src={thumb} alt={`${video.title} video thumbnail`} fill sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw'} className="object-cover opacity-76 transition duration-700 group-hover:scale-105 group-hover:opacity-92" unoptimized={thumb.startsWith('http')} />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/10" />
            <button
              type="button"
              onClick={() => setActive(true)}
              className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-black/70 text-smoke backdrop-blur transition hover:scale-110 hover:bg-ember hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
              aria-label={`Play ${video.title}`}
            >
              <Play fill="currentColor" />
            </button>
            {video.tag && (
              <span className="absolute left-4 top-4 right-4 w-fit max-w-[calc(100%-2rem)] rounded-full bg-black/75 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-ember backdrop-blur">
                {video.tag}
              </span>
            )}
          </>
        )}
      </div>
      <div className={cn('p-5', featured ? 'sm:p-6' : '')}>
        <p className="text-xs font-black uppercase tracking-[0.18em] text-smoke/35">ENVY CAINE Visual</p>
        <h2 className={cn('mt-2 break-words font-black uppercase leading-tight text-smoke', featured ? 'text-3xl sm:text-4xl' : 'text-2xl')}>{video.title}</h2>
        <div className="mt-5 flex flex-wrap gap-2">
          {!active && (
            <button
              type="button"
              onClick={() => setActive(true)}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-smoke px-4 py-2 text-[11px] font-black uppercase tracking-[0.13em] text-ink transition hover:bg-ember sm:w-auto"
            >
              <Play size={13} fill="currentColor" /> Load Embed
            </button>
          )}
          <Link href={video.url} target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.13em] text-smoke/70 transition hover:border-ember hover:text-ember sm:w-auto">
            Watch on YouTube <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}
