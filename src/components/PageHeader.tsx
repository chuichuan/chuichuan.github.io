import { useContent } from "../i18n";
import { site } from "../site";
import { Portrait } from "./Portrait";

export function PageHeader({
  eyebrow: e,
  index: t,
  title: n,
  description: r,
  meta: i,
  identity: o = false,
}) {
  const content = useContent();
  return (
    <section className="relative overflow-hidden border-b border-foreground-950/10 bg-background-100">
      <div className="blueprint-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-12 pt-14 md:px-8 md:pb-16 md:pt-20">
        <div className="flex items-center gap-3">
          <span className="font-label text-[13px] tracking-[0.22em] text-primary-600">
            {t}
          </span>
          <span className="h-px w-10 bg-primary-400" aria-hidden="true" />
          <span className="label-mono text-foreground-500">{e}</span>
        </div>
        {o ? (
          <div className="mt-5 flex items-center gap-4">
            <Portrait size="profile" />
            <div>
              <p className="font-heading text-[1.25rem] font-bold text-foreground-950 md:text-[1.4rem]">
                {site.name}
              </p>
              <p className="label-mono mt-1 text-foreground-500">
                {content.nav.roleTag}
              </p>
            </div>
          </div>
        ) : null}
        <h1 className="mt-5 max-w-3xl text-[2rem] font-bold leading-[1.28] text-foreground-950 md:text-[3.1rem] md:leading-[1.2]">
          {n}
        </h1>
        <p className="mt-5 max-w-2xl text-[16px] leading-[2] text-foreground-600 md:text-[18px]">
          {r}
        </p>
        {i && i.length > 0 && (
          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {i.map((e) => (
              <div
                key={e.label}
                className="border-t border-foreground-950/20 pt-3"
              >
                <dt className="label-mono text-foreground-500">{e.label}</dt>
                <dd className="mt-1.5 font-heading text-[1.3rem] font-bold text-foreground-950 md:text-[1.5rem]">
                  {e.value}
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </section>
  );
}
