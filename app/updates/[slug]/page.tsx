import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CalendarDays, Tag } from 'lucide-react';
import { Section } from '@/components/Section';
import { UpdateCard } from '@/components/UpdateCard';
import { formatUpdateDate, getUpdateBySlug, getUpdatesByCategory, updates } from '@/data/updates';
import { absoluteUrl } from '@/lib/seo';

type UpdateDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return updates.map((update) => ({ slug: update.slug }));
}

export async function generateMetadata({ params }: UpdateDetailPageProps) {
  const { slug } = await params;
  const update = getUpdateBySlug(slug);

  if (!update) {
    return { title: 'Update Not Found' };
  }

  return {
    title: update.title,
    description: update.excerpt,
    alternates: {
      canonical: absoluteUrl(`/updates/${update.slug}`)
    },
    openGraph: {
      title: update.title,
      description: update.excerpt,
      url: absoluteUrl(`/updates/${update.slug}`),
      siteName: 'ENVY CAINE',
      images: [
        {
          url: absoluteUrl(update.image),
          width: 1200,
          height: 630,
          alt: `${update.title} update image`
        }
      ],
      type: 'article',
      publishedTime: `${update.date}T00:00:00.000Z`
    },
    twitter: {
      card: 'summary_large_image',
      title: update.title,
      description: update.excerpt,
      images: [absoluteUrl(update.image)]
    }
  };
}

export default async function UpdateDetailPage({ params }: UpdateDetailPageProps) {
  const { slug } = await params;
  const update = getUpdateBySlug(slug);

  if (!update) {
    notFound();
  }

  const relatedUpdates = getUpdatesByCategory(update.category)
    .filter((item) => item.slug !== update.slug)
    .slice(0, 3);

  return (
    <div className="pt-24">
      <Section className="pb-8">
        <Link href="/updates" className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/70 transition hover:border-ember hover:text-ember sm:text-xs">
          <ArrowLeft size={14} /> Back to Updates
        </Link>

        <article className="overflow-hidden rounded-lg border border-white/10 bg-black shadow-steel">
          <div className="relative min-h-[360px] overflow-hidden bg-coal sm:min-h-[520px]">
            <Image src={update.image} alt={`${update.title} update image`} fill priority sizes="(min-width: 1024px) 80rem, 100vw" className="object-cover opacity-76" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">
              <div className="mb-5 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-ember backdrop-blur">
                  <Tag size={13} /> {update.category}
                </span>
                <span className="inline-flex items-center gap-2 rounded-full bg-black/75 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-smoke/65 backdrop-blur">
                  <CalendarDays size={13} /> {formatUpdateDate(update.date)}
                </span>
                {update.featured && (
                  <span className="rounded-full bg-ember px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-ink">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="max-w-5xl text-4xl font-black uppercase leading-none text-smoke sm:text-6xl">{update.title}</h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-smoke/72">{update.excerpt}</p>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_18rem] lg:p-10">
            <div className="space-y-6">
              {update.body.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-9 text-smoke/68">
                  {paragraph}
                </p>
              ))}
            </div>
            <aside className="rounded-lg border border-white/10 bg-white/[.035] p-5">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-ember">Official Note</p>
              <p className="mt-4 leading-7 text-smoke/58">
                This post is part of the verified ENVY CAINE update feed. Use the official links on this site for music, videos, booking, and Finesstional details.
              </p>
              <Link href="/updates" className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-smoke/70 transition hover:text-ember">
                View all updates <ArrowUpRight size={13} />
              </Link>
            </aside>
          </div>
        </article>
      </Section>

      <Section eyebrow="Related" title={`More ${update.category} updates`} className="pt-8">
        {relatedUpdates.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {relatedUpdates.map((item) => (
              <UpdateCard key={item.slug} update={item} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-dashed border-white/15 bg-white/[.02] p-6 text-smoke/62 sm:p-8">
            <p className="text-2xl font-black uppercase text-smoke">No related updates yet</p>
            <p className="mt-3 max-w-2xl leading-7">More {update.category.toLowerCase()} updates will appear here when they are published.</p>
          </div>
        )}
      </Section>
    </div>
  );
}
