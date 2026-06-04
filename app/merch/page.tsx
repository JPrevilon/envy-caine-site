import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Clock, PackageCheck, Ruler, ShieldCheck, Shirt, Truck } from 'lucide-react';
import { NotifyMeForm } from '@/components/NotifyMeForm';
import { brandCopy, commerceConfig, products } from '@/data/merch';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Finesstional',
  description: 'Preview the FINESSTIONAL Mission Complete Tee, a coming-soon streetwear drop with checkout closed until launch details are finalized.',
  path: '/merch',
  image: '/assets/merch/finesstional-mission-complete-tee.webp'
});

const pendingItems = [
  { label: 'Price', body: 'Final retail price is not published yet.' },
  { label: 'Sizes', body: 'Preferred-size interest is open, but the final size run is not confirmed.' },
  { label: 'Inventory', body: 'No inventory quantity is being claimed before launch.' },
  { label: 'Shipping', body: 'Shipping zones, rates, and handling windows are still being finalized.' }
];

const brandCode = [
  'Intent in the design',
  'Discipline in the rollout',
  'Completion in every drop',
  'No shortcuts, no waste'
];

export default function MerchPage() {
  const product = products[0];

  return (
    <div className="pt-24">
      <section id="drop-preview" className="relative overflow-hidden border-b border-white/10 bg-black px-5 py-16 sm:px-8 lg:px-10">
        <div className="absolute inset-0 opacity-25 [background-image:url('/assets/generated/brand-grid-texture.png')] [background-size:760px_auto]" />
        <div className="absolute right-0 top-0 h-80 w-80 translate-x-24 -translate-y-24 rounded-full bg-ember/15 blur-3xl" />
        <div className="relative mx-auto grid min-w-0 max-w-7xl gap-10 lg:grid-cols-[1.08fr_.92fr] lg:items-center">
          <div className="w-full min-w-0 max-w-[20rem] sm:max-w-none lg:max-w-none">
            <p className="mb-4 text-xs font-black uppercase tracking-[0.24em] text-ember">Drop Preview</p>
            <div className="block text-4xl font-black uppercase leading-none text-smoke/80 sm:hidden">Finesstional</div>
            <Image src="/assets/logo/finesstional-wordmark.png" alt="FINESSTIONAL" width={1800} height={420} sizes="(min-width: 1024px) 44rem, 90vw" className="hidden h-auto w-full max-w-3xl sm:block" />
            <h1 className="mt-8 break-words text-4xl font-black uppercase leading-none text-smoke sm:text-7xl">
              Mission Complete Tee
            </h1>
            <p className="mt-4 text-sm font-black uppercase tracking-[0.18em] text-smoke/45">{brandCopy.slogan}</p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-smoke/68">{brandCopy.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink sm:w-auto sm:text-xs">
                <Clock size={15} /> {product.status}
              </span>
              <a href="#notify-me" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-ember/45 bg-ember/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke transition hover:bg-ember hover:text-ink sm:w-auto sm:text-xs">
                Notify Me <ArrowUpRight size={15} />
              </a>
              <Link href={brandCopy.makingOf} target="_blank" rel="noreferrer" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/10 px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-smoke/65 transition hover:border-ember hover:text-ember sm:w-auto sm:text-xs">
                Behind the Tee <ArrowUpRight size={15} />
              </Link>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-7 text-smoke/48">
              Checkout opens only when the drop goes live. No price, inventory, shipping, or payment flow is active yet.
            </p>
          </div>

          <div className="relative min-w-0">
            <div className="absolute -inset-6 rounded-lg bg-ember/10 blur-3xl" />
            <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-white/[.035] shadow-steel">
              <Image src={product.image} alt="FINESSTIONAL Mission Complete black tee mockup" fill sizes="(min-width: 1024px) 44vw, 100vw" className="object-contain p-6" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,.08),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,.55))]" />
              <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/75 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-ember backdrop-blur">
                Coming Soon
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="product-details" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
        <div>
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember">Product Details</p>
          <h2 className="text-4xl font-black uppercase leading-none text-smoke sm:text-5xl">{product.brand} &ldquo;{product.title}&rdquo;</h2>
          <p className="mt-5 leading-8 text-smoke/62">{product.description}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {(product.details ?? product.specs).map((detail) => (
            <div key={detail} className="rounded-lg border border-white/10 bg-white/[.035] p-5 shadow-steel">
              <CheckCircle2 className="mb-4 text-ember" size={19} />
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-smoke/72">{detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="brand-code" className="relative overflow-hidden border-y border-white/10 bg-black px-5 py-16 sm:px-8 lg:px-10">
        <div className="absolute inset-0 opacity-20 [background-image:url('/assets/generated/brand-grid-texture.png')]" />
        <div className="relative mx-auto grid max-w-7xl gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember">Brand Code</p>
            <h2 className="text-4xl font-black uppercase leading-none text-smoke sm:text-5xl">{brandCopy.slogan}</h2>
            <p className="mt-5 max-w-2xl leading-8 text-smoke/64">{brandCopy.description}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {brandCode.map((item) => (
              <div key={item} className="rounded-lg border border-white/10 bg-white/[.035] p-5">
                <ShieldCheck className="mb-4 text-ember" size={20} />
                <p className="text-sm font-black uppercase tracking-[0.14em] text-smoke/70">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="size-shipping" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="mb-10 max-w-3xl">
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember">Size/Shipping Coming Soon</p>
          <h2 className="text-4xl font-black uppercase leading-none text-smoke sm:text-5xl">Launch details stay closed until approved</h2>
          <p className="mt-5 leading-8 text-smoke/62">
            Size selection on this page is for interest only. It does not reserve inventory, create an order, or activate checkout.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {pendingItems.map((item) => (
            <div key={item.label} className="rounded-lg border border-white/10 bg-white/[.035] p-5 shadow-steel">
              {item.label === 'Sizes' ? <Ruler className="mb-4 text-ember" /> : item.label === 'Shipping' ? <Truck className="mb-4 text-ember" /> : <PackageCheck className="mb-4 text-ember" />}
              <h3 className="text-xl font-black uppercase text-smoke">{item.label}</h3>
              <p className="mt-3 text-sm leading-6 text-smoke/58">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="notify-me" className="mx-auto grid max-w-7xl gap-8 px-5 pb-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
        <div className="rounded-lg border border-white/10 bg-black p-6 shadow-steel sm:p-8">
          <Shirt className="mb-5 text-ember" size={28} />
          <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember">Notify Me</p>
          <h2 className="text-4xl font-black uppercase leading-none text-smoke sm:text-5xl">Notify list only</h2>
          <p className="mt-5 leading-8 text-smoke/62">
            This page is staged for a future Shopify or Stripe integration, but commerce is currently {commerceConfig.checkoutMode}.
            The drop needs price, sizes, inventory, shipping rules, refund policy, payment provider, and tax setup before launch.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {commerceConfig.launchRequirements.map((item) => (
              <span key={item} className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-smoke/45">
                {item}
              </span>
            ))}
          </div>
        </div>
        <NotifyMeForm sizes={product.sizes} />
      </section>
    </div>
  );
}
