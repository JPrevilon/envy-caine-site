import Link from 'next/link';
import { ArrowUpRight, FileText, Inbox, Layers3 } from 'lucide-react';
import { Section } from '@/components/Section';
import { UpdateCard } from '@/components/UpdateCard';
import { featuredUpdates, getUpdatesByCategory, updateCategories, updates, updatesCmsNotes } from '@/data/updates';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Updates',
  description: 'Read official ENVY CAINE updates for music, videos, Finesstional drops, shows, press, and release notes.',
  path: '/updates'
});

export default function UpdatesPage() {
  const leadUpdate = featuredUpdates[0];

  return (
    <div className="pt-24">
      <Section eyebrow="Updates" title="Releases, drops, shows, press, and official notes" className="pb-8">
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-black p-6 shadow-steel sm:p-8">
          <div className="absolute inset-0 opacity-25 [background-image:url('/assets/generated/brand-grid-texture.png')] [background-size:760px_auto]" />
          <div className="absolute right-0 top-0 h-64 w-64 translate-x-14 -translate-y-16 rounded-full bg-ember/15 blur-3xl" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end">
            <div>
              <p className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-ember">
                <Layers3 size={16} /> Official Feed
              </p>
              <h1 className="mt-3 max-w-4xl text-4xl font-black uppercase leading-none text-smoke sm:text-6xl">
                Official update feed
              </h1>
              <p className="mt-5 max-w-2xl leading-8 text-smoke/62">
                Verified notes for music, visuals, Finesstional previews, shows, press, and official announcements.
              </p>
            </div>
            <Link
              href="/updates#cms-notes"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink transition hover:bg-ember sm:text-xs"
            >
              Admin Notes <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </Section>

      <Section eyebrow="Featured" title="Lead update" className="py-8">
        {leadUpdate ? (
          <UpdateCard update={leadUpdate} featured />
        ) : (
          <EmptyUpdatesState title="No featured update yet" body="A featured post will appear here when the next official announcement is selected." />
        )}
      </Section>

      <Section eyebrow="Categories" title="Browse the update system" className="py-8">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {updateCategories.map((category) => {
            const count = getUpdatesByCategory(category).length;
            return (
              <a
                key={category}
                href={`#${category.toLowerCase()}`}
                className="rounded-lg border border-white/10 bg-white/[.035] p-5 shadow-steel transition hover:border-ember/45"
              >
                <p className="text-xs font-black uppercase tracking-[0.18em] text-ember">{category}</p>
                <p className="mt-3 text-3xl font-black text-smoke">{count}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-smoke/35">{count === 1 ? 'Update' : 'Updates'}</p>
              </a>
            );
          })}
        </div>
      </Section>

      <Section eyebrow="All Updates" title="Latest official notes" className="py-8">
        {updates.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {updates.map((update) => (
              <UpdateCard key={update.slug} update={update} />
            ))}
          </div>
        ) : (
          <EmptyUpdatesState title="No updates published" body="Official updates will appear here when they are ready." />
        )}
      </Section>

      {updateCategories.map((category) => {
        const categoryUpdates = getUpdatesByCategory(category);
        return (
          <Section key={category} id={category.toLowerCase()} eyebrow={category} title={`${category} updates`} className="py-8">
            {categoryUpdates.length > 0 ? (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {categoryUpdates.map((update) => (
                  <UpdateCard key={update.slug} update={update} />
                ))}
              </div>
            ) : (
              <EmptyUpdatesState title={`No ${category.toLowerCase()} updates yet`} body={`Official ${category.toLowerCase()} updates will appear here when they are ready.`} />
            )}
          </Section>
        );
      })}

      <Section id="cms-notes" eyebrow="Admin Notes" title="Future dashboard setup" className="pb-20 pt-8">
        <div className="rounded-lg border border-white/10 bg-black p-6 shadow-steel sm:p-8">
          <FileText className="mb-5 text-ember" />
          <div className="grid gap-4 md:grid-cols-2">
            {updatesCmsNotes.map((note) => (
              <p key={note} className="rounded-lg border border-white/10 bg-white/[.035] p-5 leading-7 text-smoke/62">
                {note}
              </p>
            ))}
          </div>
          <Link
            href="/updates"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/70 transition hover:border-ember hover:text-ember sm:text-xs"
          >
            Local source remains data/updates.ts <ArrowUpRight size={14} />
          </Link>
        </div>
      </Section>
    </div>
  );
}

function EmptyUpdatesState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-lg border border-dashed border-white/15 bg-white/[.02] p-6 text-smoke/62 sm:p-8">
      <Inbox className="mb-4 text-ember" />
      <h3 className="text-2xl font-black uppercase text-smoke">{title}</h3>
      <p className="mt-3 max-w-2xl leading-7">{body}</p>
    </div>
  );
}
