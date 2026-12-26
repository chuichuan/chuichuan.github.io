import { useContent } from "../../i18n";

export function HomeExpertise() {
  let { expertise: e } = useContent().home;
  return (
    <section className="border-b border-foreground-950/10">
      <div className="mx-auto w-full max-w-[1200px] px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-primary-600">{e.eyebrow}</p>
            <h2 className="mt-3 text-[1.75rem] font-bold text-foreground-950 md:text-[2.5rem]">
              {e.title}
            </h2>
          </div>
          <p className="max-w-md text-[16px] leading-[2] text-foreground-600">
            {e.lead}
          </p>
        </div>
        <div className="mt-10 grid gap-px bg-foreground-950/10 sm:grid-cols-2 lg:grid-cols-3">
          {e.items.map((e) => (
            <div
              key={e.title}
              className="group flex flex-col bg-background-50 p-7 transition-colors hover:bg-background-100 md:p-8"
            >
              <span className="flex h-12 w-12 items-center justify-center border border-foreground-950/20 text-foreground-800 transition-colors group-hover:border-primary-500 group-hover:text-primary-600">
                <i
                  className={`${e.icon} text-2xl leading-none`}
                  aria-hidden="true"
                />
              </span>
              <h3 className="mt-5 font-heading text-[18px] font-bold leading-snug text-foreground-950 md:text-[19px]">
                {e.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.95] text-foreground-600 md:text-[16px]">
                {e.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
