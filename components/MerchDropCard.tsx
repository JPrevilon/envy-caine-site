import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/data/merch';

export function MerchDropCard({ product, large = false }: { product: Product; large?: boolean }) {
  return (
    <article className="grid overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel lg:grid-cols-[1.1fr_.9fr]">
      <div className={`relative min-h-[340px] bg-black ${large ? 'lg:min-h-[560px]' : 'lg:min-h-[500px]'}`}>
        <Image src={product.image} alt={`${product.brand} ${product.title} product mockup`} fill sizes="(min-width: 1024px) 52vw, 100vw" className="object-contain p-4" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(255,255,255,.06),transparent_40%)]" />
      </div>
      <div className="flex flex-col justify-center p-7 sm:p-10">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-ember sm:tracking-[0.28em]">{product.brand}</p>
        <h3 className="mt-3 text-4xl font-black uppercase leading-none text-smoke sm:text-6xl">{product.title}</h3>
        <p className="mt-4 text-sm font-black uppercase tracking-[0.16em] text-smoke/45 sm:tracking-[0.22em]">{product.slogan}</p>
        <p className="mt-6 max-w-xl text-base leading-8 text-smoke/68">{product.description}</p>
        <div className="mt-7 grid gap-2 sm:grid-cols-2">
          {product.specs.map((spec) => (
            <span key={spec} className="rounded-full border border-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.13em] text-smoke/55 sm:text-xs sm:tracking-[0.16em]">{spec}</span>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap gap-2">
          {product.sizes.map((size) => <span key={size} className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-xs font-black text-smoke/70">{size}</span>)}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink sm:text-xs sm:tracking-[0.2em]">{product.status}</span>
          {product.checkoutUrl ? (
            <Link href={product.checkoutUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-ember/50 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ember sm:text-xs sm:tracking-[0.2em]">Buy Now <ArrowUpRight size={15} /></Link>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/45 sm:text-xs sm:tracking-[0.2em]">Launch details pending</span>
          )}
        </div>
      </div>
    </article>
  );
}
