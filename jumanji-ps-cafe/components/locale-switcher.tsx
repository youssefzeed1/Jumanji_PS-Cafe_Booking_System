"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { locales } from "@/i18n";

export function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: string) {
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  }

  const other = locales.find((l) => l !== locale)!;

  return (
    <button
      onClick={() => switchTo(other)}
      className="flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated"
      aria-label="Switch language"
    >
      <Globe className="h-3.5 w-3.5 text-jumanji-yellow" />
      {other === "ar" ? "العربية" : "English"}
    </button>
  );
}
