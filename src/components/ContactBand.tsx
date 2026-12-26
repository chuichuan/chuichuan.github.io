import { useContent } from "../i18n";
import { site } from "../site";

export function ContactBand({
  title: e,
  description: t,
}: {
  title?: string;
  description?: string;
}) {
  let n = useContent(),
    r = e ?? n.contactBand.defaultTitle,
    i = t ?? n.contactBand.defaultDescription;
  return (
    <section className="relative overflow-hidden bg-foreground-950 text-background-50">
      <div
        className="blueprint-grid-light absolute inset-0"
        aria-hidden="true"
      />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="label-mono text-primary-300">
              {n.contactBand.eyebrow}
            </p>
            <h2 className="mt-4 max-w-xl text-[1.95rem] font-bold leading-[1.35] md:text-[2.9rem] md:leading-[1.2]">
              {r}
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[2] text-background-50/75 md:text-[18px]">
              {i}
            </p>
          </div>
          <div className="lg:justify-self-end">
            <a
              href={`mailto:${site.email}`}
              className="group flex w-full cursor-pointer items-center justify-between gap-6 rounded-full bg-background-50 px-6 py-4 text-foreground-950 transition-colors hover:bg-primary-300 sm:px-7"
            >
              <span className="flex min-w-0 flex-col">
                <span className="label-mono text-foreground-500">
                  {n.common.emailLabel}
                </span>
                <span className="truncate font-heading text-[19px] font-bold md:text-[1.35rem]">
                  {site.email}
                </span>
              </span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground-950 text-background-50">
                <i
                  className="ri-arrow-right-up-line text-lg leading-none"
                  aria-hidden="true"
                />
              </span>
            </a>
            <p className="mt-3.5 text-center font-label text-[12px] uppercase tracking-[0.12em] text-background-50/55 lg:text-right">
              {n.contactBand.available}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
