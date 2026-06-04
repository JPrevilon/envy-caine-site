import Link from 'next/link';
import { siteConfig, navItems } from '@/data/site';
import { SocialLinks } from '@/components/SocialLinks';
import { FooterLogo } from '@/components/EnvyLogo';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black px-5 py-14 sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_.7fr_.9fr]">
        <div>
          <FooterLogo className="mb-6" />
          <p className="max-w-md text-sm leading-7 text-smoke/65">{siteConfig.tagline}</p>
        </div>
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-ember sm:tracking-[0.26em]">Explore</p>
          <div className="grid grid-cols-2 gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-smoke/70 hover:text-smoke">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-black uppercase tracking-[0.2em] text-ember sm:tracking-[0.26em]">Official Links</p>
          <SocialLinks compact />
          <p className="mt-8 text-xs uppercase tracking-[0.16em] text-smoke/35 sm:tracking-[0.22em]">© {new Date().getFullYear()} ENVY CAINE / FINESSTIONAL</p>
        </div>
      </div>
    </footer>
  );
}
