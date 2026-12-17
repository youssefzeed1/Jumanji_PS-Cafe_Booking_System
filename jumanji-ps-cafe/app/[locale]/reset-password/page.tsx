import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Set New Password",
};

export default async function ResetPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const localePath = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <AuthCard title="Set a new password" subtitle="Choose a new password for your account." localePath={localePath}>
      <ResetPasswordForm />
    </AuthCard>
  );
}
