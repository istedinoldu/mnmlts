import { CONTACT, SOCIAL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

// Not: production domain'iniz farklıysa burayı güncelleyin.
export const SITE_URL = "https://minimelts.com.tr";

const isProd = process.env.NODE_ENV === "production";

export const SITE = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  ogImage: isProd ? "/mnmlts/images/hero.png" : "/images/hero.png",
  logo: isProd ? "/mnmlts/images/logo.png" : "/images/logo.png",
  contact: CONTACT,
  social: SOCIAL,
} as const;
