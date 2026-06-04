'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Flame, Newspaper, Play, Radio, Shirt } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import { HeroLogo } from '@/components/EnvyLogo';
import { ReactiveFireCanvas } from '@/components/ReactiveFireCanvas';
import { siteConfig } from '@/data/site';

export function FireHero() {
  const reduceMotion = useReducedMotion();
  const [isMobileMotion, setIsMobileMotion] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(useTransform(pointerY, [-1, 1], [5, -5]), { stiffness: 90, damping: 28 });
  const tiltY = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), { stiffness: 90, damping: 28 });
  const posterX = useSpring(useTransform(pointerX, [-1, 1], [18, -18]), { stiffness: 70, damping: 24 });
  const posterY = useSpring(useTransform(pointerY, [-1, 1], [16, -16]), { stiffness: 70, damping: 24 });
  const emberX = useTransform(posterX, (value) => value * -0.45);
  const emberY = useTransform(posterY, (value) => value * -0.35);
  const glowX = useSpring(useTransform(pointerX, [-1, 1], [-52, 52]), { stiffness: 70, damping: 26 });
  const glowY = useSpring(useTransform(pointerY, [-1, 1], [-32, 32]), { stiffness: 70, damping: 26 });

  useEffect(() => {
    if (reduceMotion) return;
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const onMobileChange = () => setIsMobileMotion(mobileQuery.matches);
    onMobileChange();

    const onOrientation = (event: DeviceOrientationEvent) => {
      if (typeof event.gamma !== 'number' || typeof event.beta !== 'number') return;
      pointerX.set(Math.max(-0.35, Math.min(0.35, event.gamma / 80)));
      pointerY.set(Math.max(-0.35, Math.min(0.35, (event.beta - 35) / 90)));
    };

    window.addEventListener('deviceorientation', onOrientation);
    mobileQuery.addEventListener('change', onMobileChange);
    return () => {
      window.removeEventListener('deviceorientation', onOrientation);
      mobileQuery.removeEventListener('change', onMobileChange);
    };
  }, [pointerX, pointerY, reduceMotion]);

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };

  const resetMotion = () => {
    if (reduceMotion) return;
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-ink pt-28 text-smoke"
      onPointerMove={onPointerMove}
      onPointerLeave={resetMotion}
    >
      {/* TODO: When official compressed hero loops arrive, place them in public/assets/video/ and layer muted autoplay video behind this ember artwork. */}
      <div className="absolute inset-0">
        <motion.div className="absolute -inset-8" style={reduceMotion || isMobileMotion ? undefined : { x: posterX, y: posterY }}>
          <Image src="/assets/artist/envy-studio-situation.webp" alt="ENVY CAINE studio background image" fill priority sizes="100vw" className="scale-105 object-cover opacity-35 grayscale contrast-125" />
        </motion.div>
        <motion.div className="absolute -inset-8 mix-blend-screen" style={reduceMotion || isMobileMotion ? undefined : { x: emberX, y: emberY }}>
          <Image src="/assets/generated/hero-fire-embers.png" alt="Reactive ember and fire background texture" fill sizes="100vw" className="scale-105 object-cover opacity-70" />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,.72)_35%,rgba(5,5,5,.28)_68%,#050505_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,78,18,.2),transparent_34%),linear-gradient(180deg,rgba(0,0,0,.18),#050505_88%)]" />
      </div>
      <div className="absolute inset-0 opacity-30 [background-image:url('/assets/generated/brand-grid-texture.png')] [background-size:900px_auto]" />
      <div className="absolute inset-0 opacity-[.13] mix-blend-screen [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_220_220%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22s%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.018%22_numOctaves=%223%22_seed=%227%22/%3E%3CfeColorMatrix_values=%220_0_0_0_1_0_0_0_0_.18_0_0_0_0_.05_0_0_0_.34_0%22/%3E%3C/filter%3E%3Crect_width=%22220%22_height=%22220%22_filter=%22url(%23s)%22/%3E%3C/svg%3E')]" />
      <motion.div className="absolute left-1/2 top-24 z-[1] h-64 w-[74vw] -translate-x-1/2 rounded-full bg-ember/20 blur-3xl" style={reduceMotion || isMobileMotion ? undefined : { x: glowX, y: glowY }} />
      <div className="absolute inset-0 z-[2] bg-[radial-gradient(circle_at_50%_48%,transparent_0%,rgba(0,0,0,.28)_46%,#050505_100%)]" />
      <div className="absolute inset-x-0 bottom-0 z-[2] h-56 bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      <ReactiveFireCanvas />

      <div className="relative z-20 mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:px-10">
        <motion.div className="w-full min-w-0 max-w-[20rem] sm:max-w-none" initial={reduceMotion ? false : { opacity: 0, y: isMobileMotion ? 12 : 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: isMobileMotion ? 0.45 : 0.8 }}>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-ember/30 bg-black/40 px-4 py-2 text-[11px] font-black uppercase tracking-[0.18em] text-ember shadow-ember backdrop-blur sm:text-xs sm:tracking-[0.24em]">
            <Flame size={15} /> Official Site
          </div>
          <div className="min-w-0 max-w-4xl">
            <div
              className="block text-5xl font-black uppercase leading-none text-smoke sm:hidden"
              style={{ textShadow: '0 0 30px rgba(255,78,18,.42)' }}
            >
              ENVY CAINE
            </div>
            <HeroLogo className="hidden max-w-full drop-shadow-[0_0_42px_rgba(255,78,18,.25)] sm:block" />
          </div>
          <h1 className="sr-only">ENVY CAINE Official Site</h1>
          <p className="mt-2 max-w-2xl text-lg leading-8 text-smoke/78 sm:text-2xl">{siteConfig.tagline}</p>
          <p className="mt-3 text-sm font-black uppercase tracking-[0.18em] text-smoke/40 sm:tracking-[0.28em]">{siteConfig.subTagline}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <HeroButton href="/videos" label="Watch Videos" icon={<Play size={16} fill="currentColor" />} primary />
            <HeroButton href="/music" label="Stream Music" icon={<Radio size={16} />} />
            <HeroButton href="/merch" label="Preview Finesstional" icon={<Shirt size={16} />} ember />
            <HeroButton href="/updates" label="Read Updates" icon={<Newspaper size={16} />} />
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: isMobileMotion ? 0.45 : 0.8, delay: isMobileMotion ? 0 : 0.2 }}
          className="relative hidden lg:block"
          style={reduceMotion ? undefined : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1100 }}
        >
          <div className="absolute -inset-6 rounded-lg bg-ember/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/[.04] p-4 shadow-steel backdrop-blur">
            <div className="grid gap-4">
              <HeroImage src="/assets/artist/envy-thatford-ave.webp" label="Artist world" />
              <div className="grid grid-cols-2 gap-4">
                <HeroImage src="/assets/video-thumbnails/on-the-radar-freestyle.webp" label="On The Radar" />
                <HeroImage src="/assets/merch/finesstional-mission-complete-tee.webp" label="Finesstional" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function HeroButton({
  href,
  label,
  icon,
  primary = false,
  ember = false
}: {
  href: string;
  label: string;
  icon: ReactNode;
  primary?: boolean;
  ember?: boolean;
}) {
  const className = primary
    ? 'bg-smoke text-ink shadow-[0_0_44px_rgba(218,215,205,.16)] hover:bg-ember hover:shadow-[0_0_54px_rgba(255,78,18,.38)]'
    : ember
      ? 'border border-ember/50 bg-ember/10 text-smoke hover:bg-ember hover:text-ink hover:shadow-[0_0_48px_rgba(255,78,18,.34)]'
      : 'border border-white/15 bg-white/[.04] text-smoke hover:border-ember/70 hover:bg-ember/10 hover:text-ember hover:shadow-[0_0_34px_rgba(255,78,18,.18)]';

  return (
    <Link
      href={href}
      className={`group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-4 text-[11px] font-black uppercase tracking-[0.16em] transition duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:text-xs sm:tracking-[0.22em] ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2">{icon} {label}</span>
      {!primary && <ArrowUpRight className="relative opacity-55 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" size={15} />}
    </Link>
  );
}

function HeroImage({ src, label }: { src: string; label: string }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-black">
      <Image src={src} alt={label} fill sizes="(min-width: 1024px) 22vw, 0vw" className="object-cover opacity-80 transition duration-700 hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      <p className="absolute bottom-4 left-4 right-4 text-[11px] font-black uppercase tracking-[0.18em] text-smoke/80">{label}</p>
    </div>
  );
}
