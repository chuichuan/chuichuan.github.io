import { useContent } from "../i18n";
import { site } from "../site";

export function MetricNotes({ tone = "light" }: { tone?: "light" | "dark" }) {
  const notes = useContent().metricNotes;
  const dark = tone === "dark";

  return (
    <aside
      className={`mt-8 flex gap-4 border-l-2 px-5 py-4 ${
        dark
          ? "border-primary-400 bg-background-50/[0.03]"
          : "border-primary-500 bg-background-100"
      }`}
    >
      <i
        className={`ri-information-line mt-0.5 shrink-0 text-lg leading-none ${
          dark ? "text-primary-300" : "text-primary-600"
        }`}
        aria-hidden="true"
      />
      <div>
        <p
          className={`label-mono ${dark ? "text-primary-300" : "text-primary-600"}`}
        >
          {notes.eyebrow}
        </p>
        <p
          className={`mt-2 text-[15px] font-bold ${
            dark ? "text-background-50" : "text-foreground-950"
          }`}
        >
          {notes.title}
        </p>
        <p
          className={`mt-2 text-[15px] leading-[1.95] ${
            dark ? "text-background-50/75" : "text-foreground-700"
          }`}
        >
          {notes.quality}
        </p>
        <p
          className={`mt-2 text-[15px] leading-[1.95] ${
            dark ? "text-background-50/75" : "text-foreground-700"
          }`}
        >
          {notes.speed}
        </p>
        <p
          className={`mt-2 text-[15px] leading-[1.95] ${
            dark ? "text-background-50/75" : "text-foreground-700"
          }`}
        >
          {notes.scope}
        </p>
        <p
          className={`mt-3 text-[14px] leading-relaxed ${
            dark ? "text-background-50/60" : "text-foreground-500"
          }`}
        >
          {notes.entry}
        </p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          <a
            href={site.breathfocus.home}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex cursor-pointer items-center gap-1.5 text-[15px] underline decoration-1 underline-offset-[5px] ${
              dark
                ? "text-primary-200 decoration-primary-300"
                : "text-primary-700 decoration-primary-400 hover:text-primary-800"
            }`}
          >
            {notes.siteLabel}
            <i
              className="ri-external-link-line text-sm leading-none"
              aria-hidden="true"
            />
          </a>
          <a
            href={site.breathfocus.downloads}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex cursor-pointer items-center gap-1.5 text-[15px] underline decoration-1 underline-offset-[5px] ${
              dark
                ? "text-primary-200 decoration-primary-300"
                : "text-primary-700 decoration-primary-400 hover:text-primary-800"
            }`}
          >
            {notes.downloadsLabel}
            <i
              className="ri-external-link-line text-sm leading-none"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </aside>
  );
}
