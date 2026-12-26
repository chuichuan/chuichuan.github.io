import { Link } from "react-router-dom";
import { useContent } from "../i18n";

export function NotFoundPage() {
  let e = useContent().notFound;
  return (
    <section className="relative overflow-hidden">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-start px-4 py-20 md:px-8 md:py-28">
        <span className="font-label text-[13px] tracking-[0.22em] text-primary-600">
          {e.code}
        </span>
        <h1 className="mt-4 max-w-2xl text-[2rem] font-bold leading-tight text-foreground-950 md:text-[3rem]">
          {e.title}
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.95] text-foreground-600 md:text-[17px]">
          {e.description}
        </p>
        <Link
          to="/"
          className="mt-8 flex cursor-pointer items-center gap-2 whitespace-nowrap bg-foreground-950 px-6 py-3.5 text-[15px] text-background-50 transition-colors hover:bg-primary-700"
        >
          {e.cta}
          <i
            className="ri-arrow-right-line text-base leading-none"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
