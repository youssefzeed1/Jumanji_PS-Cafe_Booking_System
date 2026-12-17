import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Log In",
  description: "Log in to your Jumanji PlayStation & Cafe account.",
};

export default async function LoginPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const localePath = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to book your next session."
      localePath={localePath}
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href={localePath("/register")} className="font-semibold text-jumanji-yellow hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
