import { Fragment } from "react";
import { Link } from "react-router-dom";
import type { TrackContent } from "../../contentTypes";

export function ExperienceTrack({ content: e }: { content: TrackContent }) {
  return (
    <section className="border-b border-foreground-950/10 bg-foreground-950 text-background-50">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="label-mono text-primary-300">{e.eyebrow}</p>
            <h2 className="mt-4 font-heading text-[2.05rem] font-bold leading-[1.25] text-background-50 md:text-[2.7rem]">
              {e.title}
            </h2>
          </div>
          <p className="text-[16px] leading-[2] text-background-50/75 md:text-[17.5px] lg:pt-10">
            {e.lead}
          </p>
        </div>
        <div className="mt-14 space-y-14 md:mt-16 md:space-y-16">
          {e.groups.map((e) => (
            <div
              key={e.id}
              className="grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16"
            >
              <div className="lg:pt-1">
                <span className="font-label text-[12px] uppercase tracking-[0.14em] text-primary-300">
                  {e.label}
                </span>
                <h3 className="mt-3 font-heading text-[1.35rem] font-bold leading-[1.35] text-background-50 md:text-[1.55rem]">
                  {e.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-[15px] leading-[1.95] text-background-50/60">
                  {e.lead}
                </p>
              </div>
              <ul className="grid gap-px bg-background-50/15">
                {e.items.map((e) => {
                  let t = (
                    <Fragment>
                      <div className="flex items-baseline gap-4">
                        <span className="font-label text-[12px] text-primary-300">
                          {e.no}
                        </span>
                        <span className="text-[17px] font-bold leading-[1.45] text-background-50 md:text-[18px]">
                          {e.title}
                        </span>
                        {e.caseId && (
                          <i
                            className="ri-arrow-right-up-line ml-auto shrink-0 self-center text-base leading-none text-primary-300 opacity-70 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-3 pl-9 text-[15px] leading-[1.95] text-background-50/65 md:text-[15.5px]">
                        {e.description}
                      </p>
                    </Fragment>
                  );
                  return e.caseId ? (
                    <li key={e.no}>
                      <Link
                        to={`/cases/${e.caseId}`}
                        className="group flex h-full cursor-pointer flex-col bg-foreground-950 px-5 py-5 transition-colors hover:bg-foreground-900 md:px-6 md:py-6"
                      >
                        {t}
                      </Link>
                    </li>
                  ) : (
                    <li
                      key={e.no}
                      className="bg-foreground-950 px-5 py-5 md:px-6 md:py-6"
                    >
                      {t}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-background-50/15 pt-6 text-[15px] leading-[2] text-background-50/55 md:text-[15.5px]">
          {e.note}
        </p>
      </div>
    </section>
  );
}
