import { useContent } from "../i18n";
import { site } from "../site";

type PortraitSize = "hero" | "profile";

const wrapClassName: Record<PortraitSize, string> = {
  hero: "portrait-avatar-wrap portrait-avatar-wrap--hero h-28 w-28 shrink-0 overflow-hidden rounded-full sm:h-36 sm:w-36 md:h-40 md:w-40",
  profile:
    "portrait-avatar-wrap portrait-avatar-wrap--profile h-24 w-24 shrink-0 overflow-hidden rounded-full sm:h-32 sm:w-32",
};

const imageSize: Record<PortraitSize, number> = {
  hero: 160,
  profile: 128,
};

export function Portrait({ size = "hero" }: { size?: PortraitSize }) {
  const alt = useContent().home.hero.portraitAlt;
  const dimension = imageSize[size];
  return (
    <picture className={wrapClassName[size]}>
      <source srcSet={site.portrait.webp} type="image/webp" />
      <img
        src={site.portrait.jpg}
        alt={alt}
        width={dimension}
        height={dimension}
        className="portrait-avatar h-full w-full object-cover object-[50%_18%] scale-110"
        decoding="async"
      />
    </picture>
  );
}
