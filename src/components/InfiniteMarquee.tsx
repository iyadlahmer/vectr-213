import { useLocale } from '../context/LocaleContext';

export function InfiniteMarquee() {
  const { t } = useLocale();

  const renderTrackItems = (keyPrefix: string) =>
    t.marquee.map((item, idx) => (
      <span
        key={`${keyPrefix}-${idx}`}
        className="inline-flex shrink-0 items-center gap-5 pe-5 font-mono text-xs font-bold tracking-widest text-[#F3F5F8]/90 uppercase"
      >
        <span>{item}</span>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#C8FF00]" aria-hidden="true" />
      </span>
    ));

  return (
    <div className="marquee-viewport border-b border-white/[0.09] bg-[#090B0E] py-3.5">
      <div className="marquee-mask mx-auto flex w-full max-w-full overflow-hidden select-none">
        {/* Track 1: Accessible Semantic List */}
        <div className="marquee-track flex shrink-0 items-center whitespace-nowrap">
          {renderTrackItems('primary')}
        </div>

        {/* Track 2: Cloned Visual Track (aria-hidden + inert) */}
        <div
          aria-hidden="true"
          inert
          className="marquee-track flex shrink-0 items-center whitespace-nowrap"
        >
          {renderTrackItems('clone')}
        </div>
      </div>
    </div>
  );
}
