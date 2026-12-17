import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("common");

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-muted">{t("comingSoon")} — Admin dashboard (Phase 5)</p>
    </main>
  );
}
