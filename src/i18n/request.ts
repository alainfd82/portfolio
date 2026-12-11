import * as rootParams from "next/root-params";
import { getRequestConfig } from "next-intl/server";
import { notFound } from "next/navigation";
import { isAppLocale, routing } from "./routing";

const messages = {
  es: () => import("@/messages/es.json"),
  en: () => import("@/messages/en.json"),
} as const;

export default getRequestConfig(async ({ locale: explicitLocale }) => {
  const locale =
    explicitLocale && isAppLocale(explicitLocale) ? explicitLocale : await rootParams.locale();

  if (!locale || !isAppLocale(locale)) {
    notFound();
  }

  return {
    locale,
    messages: (await messages[locale]()).default,
  };
});

export { routing };
