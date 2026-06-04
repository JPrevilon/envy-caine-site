'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { navItems } from '@/data/site';
import { HeaderLogo } from '@/components/EnvyLogo';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/90 backdrop-blur-xl lg:bg-ink/70">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Link href="/" onClick={() => setOpen(false)} className="group/logo flex min-w-0 max-w-[calc(100%-4.5rem)] shrink items-center" aria-label="ENVY CAINE home">
          <HeaderLogo />
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-xs font-bold uppercase tracking-[0.22em] text-smoke/70 transition hover:text-ember">
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="hidden rounded-full border border-ember/60 px-5 py-3 text-xs font-black uppercase tracking-[0.2em] text-smoke shadow-ember transition hover:bg-ember hover:text-ink lg:inline-flex">
          Booking
        </Link>
        <button
          type="button"
          className="relative z-10 inline-flex min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/35 p-3 text-smoke shadow-steel transition hover:border-ember/60 hover:text-ember lg:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-controls="mobile-nav"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={cn('grid overflow-hidden transition-all duration-300 lg:hidden', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div id="mobile-nav" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-coal/95 shadow-steel">
          <nav className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-4 text-sm font-black uppercase tracking-[0.16em] text-smoke/85 transition hover:text-ember">
                {item.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setOpen(false)} className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full border border-ember/55 px-5 py-3 text-xs font-black uppercase tracking-[0.18em] text-smoke shadow-ember transition hover:bg-ember hover:text-ink">
              Booking
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
