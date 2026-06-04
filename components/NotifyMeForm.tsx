'use client';

import { FormEvent, useState } from 'react';
import { Bell, CheckCircle2 } from 'lucide-react';

export function NotifyMeForm({ sizes }: { sizes: string[] }) {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const payload = {
      email: String(form.get('email') ?? ''),
      phone: String(form.get('phone') ?? ''),
      size: String(form.get('size') ?? ''),
      createdAt: new Date().toISOString()
    };

    try {
      const existing = window.localStorage.getItem('finesstional-notify-list');
      const list = existing ? JSON.parse(existing) as typeof payload[] : [];
      window.localStorage.setItem('finesstional-notify-list', JSON.stringify([...list, payload]));
    } catch {
      // Local preview still confirms the intent even if browser storage is unavailable.
    }

    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={onSubmit} className="rounded-lg border border-white/10 bg-white/[.035] p-6 shadow-steel sm:p-8">
      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.2em] text-ember">Notify Me</p>
          <h2 className="mt-2 text-3xl font-black uppercase leading-none text-smoke sm:text-4xl">Get the drop alert</h2>
        </div>
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ember text-ink">
          <Bell size={20} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.16em] text-smoke/45">Email</span>
          <input
            name="email"
            type="email"
            required
            placeholder="name@example.com"
            className="h-12 w-full rounded-lg border border-white/10 bg-black/60 px-4 text-sm text-smoke outline-none transition placeholder:text-smoke/25 focus:border-ember"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.16em] text-smoke/45">Phone optional</span>
          <input
            name="phone"
            type="tel"
            placeholder="For SMS later"
            className="h-12 w-full rounded-lg border border-white/10 bg-black/60 px-4 text-sm text-smoke outline-none transition placeholder:text-smoke/25 focus:border-ember"
          />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-2 block text-[11px] font-black uppercase tracking-[0.16em] text-smoke/45">Preferred size optional</span>
          <select
            name="size"
            defaultValue=""
            className="h-12 w-full rounded-lg border border-white/10 bg-black/60 px-4 text-sm text-smoke outline-none transition focus:border-ember"
          >
            <option value="">No preference yet</option>
            {sizes.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-smoke px-5 py-3 text-[11px] font-black uppercase tracking-[0.14em] text-ink transition hover:bg-ember sm:text-xs"
      >
        Join local preview list
      </button>

      <p className="mt-4 text-sm leading-6 text-smoke/50">
        This form is local/mock for V1. Connect Klaviyo, Mailchimp, Beehiiv, Twilio, or another provider before sending real alerts.
      </p>

      {submitted && (
        <p className="mt-4 flex items-center gap-2 rounded-lg border border-ember/30 bg-ember/10 px-4 py-3 text-sm font-bold text-ember">
          <CheckCircle2 size={17} /> Saved locally for preview. Checkout opens only when the drop goes live.
        </p>
      )}
    </form>
  );
}
