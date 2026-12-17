import type { Metadata } from "next";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Sign Up",
  description: "Create a Jumanji PlayStation & Cafe account.",
};

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const localePath = (path: string) => `/${locale}${path === "/" ? "" : path}`;

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join Jumanji to book rooms and track your sessions."
      localePath={localePath}
      footer={
        <>
          Already have an account?{" "}
          <Link href={localePath("/login")} className="font-semibold text-jumanji-yellow hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
