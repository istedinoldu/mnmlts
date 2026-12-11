import { CONTACT, SOCIAL, SITE_DESCRIPTION, SITE_NAME } from "@/lib/constants";

// Not: production domain'iniz farklıysa burayı güncelleyin.
export const SITE_URL = "https://minimelts.com.tr";

export const SITE = {
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  ogImage: "./images/hero.png",
  logo: "./images/logo.png",
  contact: CONTACT,
  social: SOCIAL,
} as const;
