export const site = {
  name: "I-Chuan Chu",
  nameEn: "I-Chuan Chu",
  email: "chucic@gmail.com",
  url: "https://chuichuan.github.io/",
  portrait: {
    jpg: "/assets/portrait.jpg",
    webp: "/assets/portrait.webp",
  },
  breathfocus: {
    home: "https://breathfocus.net/",
    downloads: "https://breathfocus.net/downloads.html",
  },
  brand: {
    name: "AI-TigerSTOR",
    url: "https://www.aitigerstor.com/",
    logo: {
      png: "/assets/brand/aitigerstor-logo.png",
      webp: "/assets/brand/aitigerstor-logo.webp",
    },
    mark: {
      png: "/assets/brand/aitigerstor-mark.png",
      webp: "/assets/brand/aitigerstor-mark.webp",
    },
  },
} as const;

export const LANGUAGES = [
  { code: "zh-TW", label: "繁中", title: "繁體中文" },
  { code: "en", label: "EN", title: "English" },
  { code: "ja", label: "日", title: "日本語" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

export const NAV_EN = {
  home: "Index",
  works: "Works",
  cases: "Cases",
  patents: "Patents",
  experience: "Profile",
} as const;

export const productAssets: Record<string, { image: string; url: string }> = {
  tigervision: {
    image: "/assets/tigervision.webp",
    url: "https://cloud.aitigerstor.com/product/",
  },
  tigervms: {
    image: "/assets/tigervms.webp",
    url: "https://cloud.aitigerstor.com/product/tigervms/",
  },
  breathfocus: {
    image: "/assets/breathfocus.webp",
    url: "https://breathfocus.net/",
  },
  keisokuai: {
    image: "/assets/keisokuai.webp",
    url: "https://chuichuan.github.io/keisokuai-web/",
  },
  kensaeye: {
    image: "/assets/kensaeye.webp",
    url: "https://chuichuan.github.io/kensaeye-web/product",
  },
};

export const brandProductAssets = {
  tigernas: {
    logo: {
      png: "/assets/brand/tigernas-logo.png",
      webp: "/assets/brand/tigernas-logo.webp",
    },
    url: "https://aitigerstor.com/products/tigernas",
  },
  tigerbox: {
    logo: {
      png: "/assets/brand/tigerbox-logo.png",
      webp: "/assets/brand/tigerbox-logo.webp",
    },
    url: "https://aitigerstor.com/products/tigerbox",
  },
} as const;

export type BrandProductId = keyof typeof brandProductAssets;

export const footerProductUrls = {
  tigervision: productAssets.tigervision.url,
  tigervms: productAssets.tigervms.url,
  keisokuai: productAssets.keisokuai.url,
  kensaeye: productAssets.kensaeye.url,
  breathfocus: productAssets.breathfocus.url,
  tigernas: brandProductAssets.tigernas.url,
  tigerbox: brandProductAssets.tigerbox.url,
} as const;

export type FooterProductId = keyof typeof footerProductUrls;
