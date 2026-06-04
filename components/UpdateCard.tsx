import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays } from 'lucide-react';
import type { Update } from '@/data/updates';
import { formatUpdateDate } from '@/data/updates';
import { cn } from '@/lib/utils';

export function UpdateCard({
  update,
  featured = false
}: {
  update: Update;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/updates/${update.slug}`}
      className={cn(
        'group block overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel transition hover:-translate-y-1 hover:border-ember/45',
        featured ? 'lg:grid lg:grid-cols-[1.05fr_.95fr]' : ''
      )}
    >
      <div className={cn('relative overflow-hidden bg-black', featured ? 'min-h-[320px]' : 'aspect-[16/10]')}>
        <Image
          src={update.image}
          alt={`${update.title} update image`}
          fill
          sizes={featured ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw'}
          className="object-cover opacity-72 transition duration-700 group-hover:scale-105 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-black/75 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-ember backdrop-blur">
          {update.category}
        </span>
      </div>

      <div className={cn('p-5 sm:p-6', featured ? 'flex flex-col justify-center lg:p-8' : '')}>
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-smoke/38">
          <CalendarDays size={14} />
          <span>{formatUpdateDate(update.date)}</span>
        </div>
        <h3 className={cn('mt-4 font-black uppercase leading-tight text-smoke', featured ? 'text-4xl sm:text-5xl' : 'text-2xl')}>
          {update.title}
        </h3>
        <p className="mt-4 leading-7 text-smoke/62">{update.excerpt}</p>
        <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.13em] text-smoke/70 transition group-hover:border-ember group-hover:text-ember">
          Read Update <ArrowUpRight size={13} />
        </span>
      </div>
    </Link>
  );
}
