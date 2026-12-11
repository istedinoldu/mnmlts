import { CONTACT, SOCIAL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

// Not: production domain'iniz farklıysa burayı güncelleyin.
export const SITE_URL = "https://minimelts.com.tr";

// GitHub Pages alt dizininde yayınlanıyor (https://istedinoldu.github.io/mnmlts/)
export const BASE_PATH = "/mnmlts";

export const assetPath = (path: string): string => `${BASE_PATH}${path}`;

export const SITE = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  ogImage: assetPath("/images/hero.png"),
  logo: assetPath("/images/logo.png"),
  contact: CONTACT,
  social: SOCIAL,
} as const;
