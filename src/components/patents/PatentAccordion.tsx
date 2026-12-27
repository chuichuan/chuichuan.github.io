import { useState } from "react";
import { localizePatentCases } from "../../data/patents";
import { useContent } from "../../i18n";

export function PatentAccordion() {
  let e = useContent(),
    t = localizePatentCases(e.patentsPage.cases),
    [n, r] = useState(t[0]?.id ?? ``);
  return (
    <div className="border-y border-foreground-950/20">
      {t.map((t) => {
        let i = n === t.id;
        return (
          <div
            key={t.id}
            className="border-b border-foreground-950/10 last:border-0"
          >
            <button
              type="button"
              onClick={() => r(i ? `` : t.id)}
              aria-expanded={i}
              className="group flex w-full cursor-pointer items-center gap-4 py-5 text-left md:gap-6 md:py-6"
            >
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center border font-label text-[14px] transition-colors ${i ? `border-primary-500 bg-primary-500 text-background-50` : `border-foreground-950/20 text-foreground-700 group-hover:border-foreground-950/50`}`}
              >
                {t.code}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[16px] font-bold leading-snug text-foreground-950 md:text-[18px]">
                  {t.title}
                </span>
                <span className="mt-1 block font-label text-[11px] uppercase tracking-[0.14em] text-foreground-500">
                  {t.focus} · {t.claims} {e.patentsPage.list.claimsSuffix}
                </span>
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-foreground-950/20 text-foreground-700 transition-colors group-hover:border-foreground-950/40">
                <i
                  className={`${i ? `ri-subtract-line` : `ri-add-line`} text-base leading-none`}
                  aria-hidden="true"
                />
              </span>
            </button>
            {i && (
              <div className="fade-up pb-7 pl-0 md:pl-[64px]">
                <p className="max-w-3xl text-[15px] leading-[1.95] text-foreground-700">
                  {t.summary}
                </p>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {t.points.map((e) => (
                    <li
                      key={e}
                      className="flex gap-2.5 border border-foreground-950/10 bg-background-100 px-3.5 py-2.5 text-[15px] leading-relaxed text-foreground-700"
                    >
                      <i
                        className="ri-node-tree mt-0.5 shrink-0 text-sm leading-none text-accent-600"
                        aria-hidden="true"
                      />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
