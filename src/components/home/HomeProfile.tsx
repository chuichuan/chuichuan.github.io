import { Link } from "react-router-dom";
import { useContent } from "../../i18n";

export function HomeProfile() {
  let e = useContent(),
    t = e.home.profile,
    n = e.experiencePage.education.items,
    r = e.experiencePage.experience.highlights;
  return (
    <section className="border-b border-foreground-950/10">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-primary-600">{t.eyebrow}</p>
            <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.5rem]">
              {t.title}
            </h2>
          </div>
          <Link
            to="/experience"
            className="flex cursor-pointer items-center gap-2 self-start whitespace-nowrap text-[15px] text-foreground-900 underline decoration-foreground-950/30 decoration-1 underline-offset-[6px] transition-colors hover:text-primary-700 md:self-auto"
          >
            {t.cta}
            <i
              className="ri-arrow-right-line text-base leading-none"
              aria-hidden="true"
            />
          </Link>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          <div>
            <p className="label-mono text-foreground-500">{t.educationLabel}</p>
            <ol className="mt-5 space-y-0">
              {n.map((e, t) => (
                <li
                  key={e.school}
                  className="relative flex gap-4 pb-5 last:pb-0"
                >
                  <div className="flex flex-col items-center">
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${t === n.length - 1 ? `bg-primary-500` : `bg-foreground-300`}`}
                    />
                    {t < n.length - 1 && (
                      <span
                        className="mt-1 w-px flex-1 bg-foreground-950/15"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="min-w-0 pb-1">
                    <p className="label-mono text-foreground-500">{e.stage}</p>
                    <p className="mt-1 text-[17px] font-medium text-foreground-950">
                      {e.school}
                      {e.department ? (
                        <span className="ml-2 text-[15px] font-normal text-foreground-600">
                          {e.department}
                        </span>
                      ) : null}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="divide-y divide-foreground-950/10 border-y border-foreground-950/10">
            {r.map((e, t) => (
              <div
                key={e.title}
                className="flex gap-5 py-5 first:pt-6 last:pb-6"
              >
                <span className="font-label text-[12px] text-primary-600">
                  0{t + 1}
                </span>
                <div>
                  <h3 className="text-[17px] font-bold text-foreground-950 md:text-[18px]">
                    {e.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.95] text-foreground-600 md:text-[16px]">
                    {e.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
