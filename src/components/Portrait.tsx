import { useContent } from "../i18n";
import { site } from "../site";

export function Portrait() {
  const alt = useContent().home.hero.portraitAlt;
  return (
    <picture className="portrait-avatar-wrap shrink-0">
      <source srcSet={site.portrait.webp} type="image/webp" />
      <img
        src={site.portrait.jpg}
        alt={alt}
        width={80}
        height={80}
        className="portrait-avatar rounded-full object-cover object-top"
        decoding="async"
      />
    </picture>
  );
}
