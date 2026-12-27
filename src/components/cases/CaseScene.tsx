import type { CaseLabels, CaseStudy } from "../../contentTypes";

export function CaseScene({
  study: e,
  labels: t,
}: {
  study: CaseStudy;
  labels: CaseLabels;
}) {
  return (
    <section className="border-b border-foreground-950/10 bg-background-50">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <p className="label-mono text-primary-600">{t.sceneEyebrow}</p>
            <h2 className="mt-3 text-[1.5rem] font-bold text-foreground-950 md:text-[1.9rem]">
              {t.sceneTitle}
            </h2>
            <div className="mt-5 space-y-4">
              {e.scene.map((e) => (
                <p
                  key={e.slice(0, 16)}
                  className="text-[15px] leading-[1.95] text-foreground-700 md:text-[16px]"
                >
                  {e}
                </p>
              ))}
            </div>
          </div>
          <div className="border border-foreground-950/15 bg-background-100 p-6 md:p-7">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 bg-primary-500" aria-hidden="true" />
              <h3 className="text-[15px] font-bold text-foreground-950 md:text-[16px]">
                {t.constraintsLabel}
              </h3>
            </div>
            <ul className="mt-4 space-y-3">
              {e.constraints.map((e) => (
                <li
                  key={e}
                  className="flex gap-3 border-b border-foreground-950/10 pb-3 text-[15px] leading-[1.85] text-foreground-700 last:border-b-0 last:pb-0"
                >
                  <i
                    className="ri-subtract-line mt-0.5 text-base leading-none text-primary-500"
                    aria-hidden="true"
                  />
                  <span>{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-11 border-t border-foreground-950/15 pt-8 md:mt-14">
          <p className="label-mono text-foreground-500">{t.approachLabel}</p>
          <ul className="mt-5 grid gap-5 md:grid-cols-3">
            {e.approach.map((e, t) => (
              <li key={e.slice(0, 14)} className="flex gap-4">
                <span className="font-label text-[14px] leading-none text-primary-600">
                  0{t + 1}
                </span>
                <span className="text-[15px] leading-[1.9] text-foreground-800 md:text-[15px]">
                  {e}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
