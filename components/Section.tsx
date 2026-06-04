import { cn } from '@/lib/utils';

export function Section({
  id,
  eyebrow,
  title,
  children,
  className
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn('mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10', className)}>
      {(eyebrow || title) && (
        <div className="mb-10 max-w-3xl min-w-0">
          {eyebrow && <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-ember sm:tracking-[0.32em]">{eyebrow}</p>}
          {title && <h2 className="max-w-full break-words text-2xl font-black uppercase leading-tight tracking-tight text-smoke sm:text-5xl">{title}</h2>}
        </div>
      )}
      {children}
    </section>
  );
}
