import type { CaseLabels, CaseStudy } from "../../contentTypes";

export function CaseOutcome({
  study: e,
  labels: t,
}: {
  study: CaseStudy;
  labels: CaseLabels;
}) {
  return (
    <section className="border-b border-foreground-950/10 bg-foreground-950 text-background-50">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="label-mono text-primary-300">{t.outcomeEyebrow}</p>
            <h2 className="mt-3 font-heading text-[1.6rem] font-bold leading-snug text-background-50 md:text-[2.1rem]">
              {t.outcomeTitle}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.95] text-background-50/50">
              {e.subtitle}
            </p>
          </div>
          <div>
            <ul className="space-y-4">
              {e.outcome.map((e) => (
                <li key={e.slice(0, 14)} className="flex gap-3">
                  <i
                    className="ri-check-line mt-0.5 text-base leading-none text-primary-300"
                    aria-hidden="true"
                  />
                  <span className="text-[15px] leading-[1.95] text-background-50/85 md:text-[16px]">
                    {e}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 border-l-2 border-primary-400 pl-4">
              <p className="font-label text-[11px] uppercase tracking-[0.16em] text-background-50/45">
                {t.noteLabel}
              </p>
              <p className="mt-2 text-[15px] leading-[1.95] text-background-50/65">
                {e.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
