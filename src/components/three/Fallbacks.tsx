export function HeroStaticFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="relative h-72 w-72 sm:h-80 sm:w-80">
        <div className="absolute inset-0 rounded-full border border-ekcel-gold/30" />
        <div className="absolute inset-6 rounded-full border border-white/15" />
        <div className="absolute inset-14 flex flex-col items-center justify-end gap-2 pb-10">
          <div className="flex items-end gap-3">
            <div className="h-14 w-9 rounded-sm border-t-2 border-white/60 bg-ekcel-blue-light/40" />
            <div className="h-24 w-9 rounded-sm border-t-2 border-white/80 bg-ekcel-blue-light/60" />
            <div className="h-32 w-9 rounded-sm border-t-2 border-ekcel-gold bg-ekcel-blue-light/85 shadow-[0_0_24px_rgba(251,219,49,0.28)]" />
          </div>
          <span className="mt-2 font-display text-[10px] font-semibold uppercase tracking-[0.28em] text-ekcel-gold/90">
            Since 2011
          </span>
        </div>
      </div>
    </div>
  );
}

export function JourneyStaticFallback({ activeStage }: { activeStage: number }) {
  return (
    <div className="flex h-full w-full items-end justify-center gap-6 px-6 pb-8">
      {[
        { label: '01', h: 'h-24', title: 'CSEET' },
        { label: '02', h: 'h-40', title: 'Executive' },
        { label: '03', h: 'h-56', title: 'Professional' },
      ].map((step, idx) => {
        const active = idx === activeStage;
        return (
          <div key={step.label} className="flex flex-col items-center gap-3">
            <div
              className={`w-16 rounded-t-md transition-all duration-500 sm:w-20 ${step.h} ${
                active
                  ? 'border-t-4 border-ekcel-gold bg-ekcel-blue-light shadow-[0_0_28px_rgba(251,219,49,0.28)]'
                  : 'border-t-2 border-white/25 bg-white/10'
              }`}
            />
            <span
              className={`font-display text-xs font-semibold tracking-wider ${
                active ? 'text-ekcel-gold' : 'text-white/50'
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
