import type { CaseOriginContent } from "../../contentTypes";

export function CaseOrigin({ content: e }: { content: CaseOriginContent }) {
  return (
    <section className="border-b border-foreground-950/10 bg-foreground-950 text-background-50">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <p className="label-mono text-primary-300">{e.eyebrow}</p>
            <h2 className="mt-3 font-heading text-[1.7rem] font-bold leading-[1.3] text-background-50 md:text-[2.3rem]">
              {e.title}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.95] text-background-50/70 lg:pt-9 md:text-[16px]">
            {e.lead}
          </p>
        </div>
        <ol className="mt-11 grid gap-px bg-background-50/15 md:mt-14 md:grid-cols-3">
          {e.phases.map((e) => (
            <li
              key={e.no}
              className="flex flex-col bg-foreground-950 p-6 md:p-7"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-label text-[1.5rem] font-bold leading-none text-primary-300">
                  {e.no}
                </span>
                <span className="font-label text-[11px] uppercase tracking-[0.14em] text-background-50/45">
                  {e.period}
                </span>
              </div>
              <h3 className="mt-4 text-[16px] font-bold leading-snug text-background-50 md:text-[17px]">
                {e.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.95] text-background-50/60 md:text-[15px]">
                {e.description}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-[14px] leading-[1.9] text-background-50/40">
          {e.note}
        </p>
      </div>
    </section>
  );
}
