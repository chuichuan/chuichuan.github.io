import { useContent } from "../../i18n";

export function HardwareSection() {
  let e = useContent().worksPage.hardware;
  return (
    <section
      id="hardware"
      className="scroll-mt-24 border-b border-foreground-950/10"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="font-label text-[14px] tracking-[0.2em] text-primary-600">
                {e.index}
              </span>
              <span className="h-px w-10 bg-primary-400" aria-hidden="true" />
              <span className="label-mono text-foreground-500">
                {e.eyebrow}
              </span>
            </div>
            <h2 className="mt-4 text-[1.75rem] font-bold leading-snug text-foreground-950 md:text-[2.5rem]">
              {e.title}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-[1.95] text-foreground-600">
              {e.lead}
            </p>
          </div>
          <a
            href="https://aitigerstor.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex cursor-pointer items-center gap-2 self-start whitespace-nowrap border border-foreground-950/25 px-4 py-2.5 text-[15px] text-foreground-800 transition-colors hover:border-foreground-950 hover:bg-background-100 md:self-auto"
          >
            {e.cta}
            <i
              className="ri-external-link-line text-base leading-none"
              aria-hidden="true"
            />
          </a>
        </div>
        <div className="mt-10 grid gap-px border border-foreground-950/15 bg-foreground-950/10 md:grid-cols-3">
          {e.layers.map((e) => (
            <div key={e.id} className="flex flex-col bg-background-100 p-6">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center border border-foreground-950/20 text-foreground-800">
                  <i
                    className={`${e.icon} text-xl leading-none`}
                    aria-hidden="true"
                  />
                </span>
                <span className="font-label text-[11px] tracking-[0.12em] text-foreground-400">
                  {e.label}
                </span>
              </div>
              <h3 className="mt-5 text-[1.2rem] font-bold text-foreground-950">
                {e.title}
              </h3>
              <p className="mt-1.5 font-label text-[11px] uppercase tracking-[0.08em] text-primary-700">
                {e.models}
              </p>
              <p className="mt-3 text-[15px] leading-[1.95] text-foreground-600">
                {e.description}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {e.products.map((e) => (
            <article
              key={e.id}
              className="flex flex-col border border-foreground-950/20 bg-background-100 p-6 transition-colors hover:border-foreground-950/35 md:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.16em] text-primary-600">
                    {e.series}
                  </p>
                  <h3 className="mt-2 font-heading text-[1.4rem] font-bold text-foreground-950 md:text-[1.7rem]">
                    {e.name}
                  </h3>
                  <p className="mt-1 text-[14px] text-foreground-500">
                    {e.role}
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-foreground-950/20 text-foreground-600">
                  <i
                    className="ri-hard-drive-2-line text-lg leading-none"
                    aria-hidden="true"
                  />
                </span>
              </div>
              <p className="mt-4 text-[15px] leading-[1.95] text-foreground-600">
                {e.summary}
              </p>
              <dl className="mt-5 border-t border-foreground-950/15">
                {e.specs.map((e) => (
                  <div
                    key={e.label}
                    className="grid grid-cols-[88px_1fr] gap-3 border-b border-foreground-950/10 py-2.5"
                  >
                    <dt className="font-label text-[11px] tracking-[0.06em] text-foreground-500">
                      {e.label}
                    </dt>
                    <dd className="min-w-0 text-[14px] leading-relaxed text-foreground-700">
                      {e.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex cursor-pointer items-center gap-1.5 self-start whitespace-nowrap text-[15px] text-primary-700 underline decoration-primary-400 decoration-1 underline-offset-[5px] transition-colors hover:text-primary-800"
              >
                {e.urlLabel}
                <i
                  className="ri-arrow-right-up-line text-sm leading-none"
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-14">
          <p className="label-mono text-primary-600">{e.deploymentEyebrow}</p>
          <h3 className="mt-3 text-[1.3rem] font-bold text-foreground-950 md:text-[1.6rem]">
            {e.deploymentTitle}
          </h3>
          <div className="mt-7 grid gap-px bg-foreground-950/10 sm:grid-cols-2 lg:grid-cols-4">
            {e.steps.map((e) => (
              <div key={e.step} className="bg-background-50 p-5 md:p-6">
                <span className="font-label text-[12px] tracking-[0.16em] text-primary-600">
                  {e.step}
                </span>
                <h4 className="mt-3 text-[16px] font-bold text-foreground-950">
                  {e.title}
                </h4>
                <p className="mt-2 text-[14px] leading-[1.9] text-foreground-600">
                  {e.description}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-5 flex items-start gap-2 text-[14px] leading-relaxed text-foreground-500">
            <i
              className="ri-information-line mt-0.5 shrink-0 text-sm leading-none text-primary-500"
              aria-hidden="true"
            />
            {e.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
