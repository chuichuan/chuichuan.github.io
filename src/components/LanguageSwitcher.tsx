import { useLanguage } from "../i18n";
import { LANGUAGES } from "../site";

export function LanguageSwitcher({
  fullWidth: e = false,
}: {
  fullWidth?: boolean;
}) {
  let { current: t, setLanguage: n } = useLanguage();
  return (
    <div
      role="group"
      aria-label="Language"
      className={`flex items-center gap-0.5 rounded-full border border-foreground-950/20 bg-background-100/70 px-1 py-1 ${e ? `w-full justify-center` : ``}`}
    >
      {LANGUAGES.map((e) => {
        let r = t === e.code;
        return (
          <button
            key={e.code}
            type="button"
            onClick={() => n(e.code)}
            aria-pressed={r}
            title={e.title}
            className={`cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 text-[13px] transition-colors ${r ? `bg-foreground-950 text-background-50` : `text-foreground-600 hover:text-foreground-950`}`}
          >
            {e.label}
          </button>
        );
      })}
    </div>
  );
}
