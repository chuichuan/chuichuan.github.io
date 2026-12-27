import { Link } from "react-router-dom";
import type { CaseStudy } from "../../contentTypes";

export function CaseCard({
  study: e,
  openLabel: t,
}: {
  study: CaseStudy;
  openLabel: string;
}) {
  return (
    <Link
      to={`/cases/${e.id}`}
      className="group flex cursor-pointer flex-col justify-between border border-foreground-950/15 bg-background-50 p-6 transition-colors hover:border-foreground-950/45 md:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-label text-[12px] tracking-[0.18em] text-primary-600">
            {e.index}
          </span>
          <span className="font-label text-[11px] uppercase tracking-[0.14em] text-foreground-400">
            {e.category}
          </span>
        </div>
        <h3 className="mt-4 font-heading text-[1.25rem] font-bold leading-snug text-foreground-950 md:text-[1.4rem]">
          {e.name}
        </h3>
        <p className="mt-2 text-[15px] leading-[1.85] text-foreground-600 md:text-[15px]">
          {e.subtitle}
        </p>
        <p className="mt-4 border-l-2 border-primary-300 pl-3 text-[15px] leading-[1.9] text-foreground-700">
          {e.tagline}
        </p>
        <p className="mt-4 line-clamp-3 text-[14px] leading-[1.9] text-foreground-500 md:text-[15px]">
          {e.scene[0]}
        </p>
      </div>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-foreground-950/10 pt-4">
        <span className="text-[15px] font-medium text-foreground-900">{t}</span>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground-950/20 text-foreground-900 transition-colors group-hover:border-foreground-950 group-hover:bg-foreground-950 group-hover:text-background-50">
          <i
            className="ri-arrow-right-line text-base leading-none"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
