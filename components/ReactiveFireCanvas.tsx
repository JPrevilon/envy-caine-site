'use client';

import { useEffect, useRef } from 'react';

export function ReactiveFireCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let raf = 0;
    let pauseTimer = 0;
    let width = 0;
    let height = 0;
    let visible = true;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = { x: 0.5, y: 0.58, active: false };
    const particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; life: number; max: number; hue: number }> = [];

    const paintHeat = () => {
      ctx.clearRect(0, 0, width, height);
      const bottom = ctx.createLinearGradient(0, height * 0.28, 0, height);
      bottom.addColorStop(0, 'rgba(255, 78, 18, 0)');
      bottom.addColorStop(0.68, 'rgba(130, 18, 0, .12)');
      bottom.addColorStop(1, 'rgba(255, 68, 12, .34)');
      ctx.fillStyle = bottom;
      ctx.fillRect(0, 0, width, height);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1 : 1.6);
      width = window.innerWidth;
      height = Math.max(window.innerHeight, 680);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (motionQuery.matches) paintHeat();
    };

    const maxParticles = () => (width < 768 ? 48 : 180);

    const spawn = (count: number) => {
      const room = maxParticles() - particles.length;
      if (room <= 0) return;
      const cappedCount = Math.min(count, room);
      for (let i = 0; i < cappedCount; i++) {
        const fromPointer = pointer.active && Math.random() > 0.45;
        const x = fromPointer ? pointer.x * width + (Math.random() - 0.5) * 120 : Math.random() * width;
        const y = fromPointer ? pointer.y * height + Math.random() * 120 : height + Math.random() * 120;
        particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * (width < 768 ? 1 : 1.6),
          vy: -1 - Math.random() * (width < 768 ? 2.4 : 3.6),
          size: 6 + Math.random() * (width < 768 ? 24 : 38),
          life: 0,
          max: 58 + Math.random() * (width < 768 ? 52 : 100),
          hue: 14 + Math.random() * 25
        });
      }
    };

    const draw = () => {
      if (document.hidden || !visible) {
        pauseTimer = window.setTimeout(() => {
          raf = requestAnimationFrame(draw);
        }, 240);
        return;
      }

      paintHeat();

      spawn(width < 768 ? 1 : 4);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        const t = p.life / p.max;
        p.x += p.vx + Math.sin((p.life + p.size) * 0.035) * (width < 768 ? 0.45 : 0.85);
        p.y += p.vy * (0.7 + t);
        p.size *= 0.994;
        if (t >= 1 || p.size < 0.5) {
          particles.splice(i, 1);
          continue;
        }
        const alpha = Math.max(0, (1 - t) * 0.42);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        g.addColorStop(0, `hsla(${p.hue}, 100%, 64%, ${alpha})`);
        g.addColorStop(0.38, `hsla(${p.hue}, 100%, 40%, ${alpha * 0.52})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      pointer.x = event.clientX / Math.max(1, width);
      pointer.y = event.clientY / Math.max(1, height);
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    const onMotionChange = () => {
      particles.length = 0;
      cancelAnimationFrame(raf);
      window.clearTimeout(pauseTimer);
      if (motionQuery.matches) {
        paintHeat();
        return;
      }
      draw();
    };

    resize();
    if (motionQuery.matches) {
      paintHeat();
    } else {
      draw();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
    }, { threshold: 0.02 });
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(pauseTimer);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-10 opacity-90 mix-blend-screen" aria-hidden="true" />;
}
