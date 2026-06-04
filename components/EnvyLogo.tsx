import Image from 'next/image';
import { cn } from '@/lib/utils';

type LogoVariant = 'ember' | 'flat';

export function EnvyLogo({
  variant = 'ember',
  className,
  priority = false,
  sizes = '(min-width: 1024px) 42rem, 80vw'
}: {
  variant?: LogoVariant;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const src = variant === 'ember' ? '/assets/logo/envy-caine-wordmark.png' : '/assets/logo/envy-caine-wordmark-flat.png';

  return (
    <Image
      src={src}
      alt="ENVY CAINE"
      width={1800}
      height={480}
      priority={priority}
      sizes={sizes}
      className={cn('h-auto w-full max-w-full select-none object-contain', className)}
    />
  );
}

export function HeroLogo({ className }: { className?: string }) {
  return <EnvyLogo className={className} priority sizes="(min-width: 1024px) 42rem, 80vw" />;
}

export function ECMark({ className }: { className?: string }) {
  return <Image src="/assets/logo/ec-mark.png" alt="ENVY CAINE EC monogram" width={900} height={900} sizes="4rem" className={cn('h-auto w-full', className)} />;
}

export function HeaderLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex max-w-full min-w-0 items-center gap-3', className)}>
      <span className="block h-11 w-11 shrink-0 transition duration-300 group-hover/logo:scale-105 group-hover/logo:drop-shadow-[0_0_20px_rgba(255,78,18,.34)]">
        <ECMark />
      </span>
      <span className="truncate text-sm font-black uppercase tracking-[0.18em] text-smoke transition duration-300 group-hover/logo:text-ember max-[360px]:hidden sm:text-base sm:tracking-[0.24em]">
        Envy Caine
      </span>
    </span>
  );
}

export function FooterLogo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-4', className)}>
      <span className="block h-16 w-16 shrink-0">
        <ECMark />
      </span>
      <span className="block w-56 max-w-[62vw]">
        <EnvyLogo variant="flat" sizes="14rem" />
      </span>
    </span>
  );
}

export function LogoLockup({ className }: { className?: string }) {
  return (
    <div className={cn('grid gap-8 bg-ink p-8 text-smoke', className)}>
      <HeroLogo />
      <HeaderLogo />
      <FooterLogo />
      <div className="h-20 w-20">
        <ECMark />
      </div>
    </div>
  );
}
