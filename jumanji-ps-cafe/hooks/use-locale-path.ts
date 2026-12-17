"use client";

import { useLocale } from "next-intl";

/** Prefixes an internal path with the current locale, e.g. "/booking" -> "/en/booking" */
export function useLocalePath() {
  const locale = useLocale();
  return (path: string) => `/${locale}${path === "/" ? "" : path}`;
}
