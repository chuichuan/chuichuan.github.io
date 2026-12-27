import { useContent } from "../i18n";
import { site } from "../site";

export function Portrait({ size = "hero" }: { size?: "hero" | "profile" }) {
  const alt = useContent().home.hero.portraitAlt;
  return (
    <figure
      className={`portrait-shell ${size === "profile" ? "portrait-shell-profile" : ""}`}
    >
      <div className="border border-foreground-950/20 bg-background-50 p-2 shadow-[0_24px_60px_-32px_rgba(40,30,20,0.45)]">
        <picture>
          <source srcSet={site.portrait.webp} type="image/webp" />
          <img
            src={site.portrait.jpg}
            alt={alt}
            width={863}
            height={1152}
            className="portrait-photo h-full w-full object-cover object-top"
            decoding="async"
          />
        </picture>
      </div>
    </figure>
  );
}
