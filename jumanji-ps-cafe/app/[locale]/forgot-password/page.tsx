import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { ForgotPasswordForm } from "@/components/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Forgot Password",
  description: "Reset your Jumanji PlayStation & Cafe account password.",
};

export default async function ForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const localePath = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <AuthCard
      title="Reset your password"
      subtitle="Enter the email on your account and we'll send a reset link."
      localePath={localePath}
      footer={
        <Link href={localePath("/login")} className="font-semibold text-jumanji-yellow hover:underline">
          Back to login
        </Link>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
