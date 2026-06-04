import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

export function SocialLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={cn('flex flex-wrap gap-3', compact ? 'max-w-xl' : '')}>
      {siteConfig.socials.map((social) => (
        <a
          key={social.href}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ENVY CAINE ${social.label}`}
          className="inline-flex min-h-11 items-center rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-smoke/75 transition hover:border-ember/70 hover:text-ember sm:text-xs sm:tracking-[0.18em]"
        >
          {social.label}
        </a>
      ))}
    </div>
  );
}
