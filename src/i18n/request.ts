import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAppLocale, routing } from "./routing";

const messages = {
  es: () => import("@/messages/es.json"),
  en: () => import("@/messages/en.json"),
} as const;

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = await requestLocale;

  if (!locale || !isAppLocale(locale)) {
    notFound();
  }

  return {
    locale,
    messages: (await messages[locale]()).default,
  };
});

export { routing };
