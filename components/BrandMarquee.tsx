export function BrandMarquee() {
  const words = ['Forever Situated', 'Situation Gang', 'More times bagging small times', 'Feel Me', 'NO CRUMB LEFT BEHIND'];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-ember py-4 text-ink">
      <div className="flex gap-8 whitespace-nowrap text-base font-black uppercase tracking-[0.14em] motion-reduce:animate-none sm:animate-[marquee_22s_linear_infinite] sm:text-lg sm:tracking-[0.2em]">
        {[...words, ...words, ...words].map((word, i) => <span key={`${word}-${i}`}>{word}</span>)}
      </div>
    </div>
  );
}
