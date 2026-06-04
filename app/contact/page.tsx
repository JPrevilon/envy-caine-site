import Link from 'next/link';
import { Mail, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/Section';
import { SocialLinks } from '@/components/SocialLinks';
import { siteConfig } from '@/data/site';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Contact',
  description: 'Contact ENVY CAINE for booking, press, management, partnerships, and business inquiries through official channels.',
  path: '/contact'
});

export default function ContactPage() {
  return (
    <div className="pt-24">
      <Section eyebrow="Contact" title="Booking, press, and business">
        <div className="grid gap-6 lg:grid-cols-2">
          <ContactCard title="Booking" email={siteConfig.bookingEmail} body="For booking, features, press, and business inquiries, contact the official ENVY CAINE team." />
          <ContactCard title="Management" email={siteConfig.managementEmail} body="For management, partnerships, rollout planning, and brand opportunities." />
        </div>
      </Section>
      <Section eyebrow="Official pages" title="Follow verified channels" className="pt-0">
        <SocialLinks />
      </Section>
    </div>
  );
}

function ContactCard({ title, email, body }: { title: string; email: string; body: string }) {
  return (
    <article className="rounded-lg border border-white/10 bg-white/[.035] p-6 shadow-steel sm:p-8">
      <div className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-ember text-ink"><Mail /></div>
      <p className="text-xs font-black uppercase tracking-[0.2em] text-ember sm:tracking-[0.28em]">{title}</p>
      <h2 className="mt-3 text-2xl font-black uppercase text-smoke [overflow-wrap:anywhere] sm:text-3xl">{email}</h2>
      <p className="mt-4 leading-8 text-smoke/62">{body}</p>
      <Link href={`mailto:${email}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink hover:bg-ember sm:text-xs sm:tracking-[0.2em]">
        Send email <ArrowUpRight size={15} />
      </Link>
    </article>
  );
}
