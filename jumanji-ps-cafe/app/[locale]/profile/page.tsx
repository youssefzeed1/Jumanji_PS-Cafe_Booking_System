import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Mail, ShieldCheck } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";
import { ProfileForm } from "@/components/auth/profile-form";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { ResendVerification } from "@/components/auth/resend-verification";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "My Profile",
};

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Middleware already gates this route, but guard defensively in case
  // the page is ever reached directly without the middleware running.
  if (!user) redirect(`/${locale}/login?next=/profile`);

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, phone, preferred_locale, role")
    .eq("id", user.id)
    .single();

  const verified = Boolean(user.email_confirmed_at);

  return (
    <>
      <Navbar />
      <main className="container max-w-2xl py-16">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold">My Profile</h1>
            <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              <Mail className="h-3.5 w-3.5" /> {user.email}
            </p>
          </div>
          <SignOutButton />
        </div>

        {!verified && (
          <Card className="mb-6 border-jumanji-yellow/40 bg-jumanji-yellow/5 p-4">
            <CardContent className="flex items-center justify-between gap-4 p-0">
              <p className="text-sm">Your email isn&apos;t verified yet — check your inbox.</p>
              <ResendVerification email={user.email ?? ""} />
            </CardContent>
          </Card>
        )}

        {verified && (
          <div className="mb-6 flex items-center gap-1.5 text-xs font-semibold text-success">
            <ShieldCheck className="h-4 w-4" /> Email verified
          </div>
        )}

        <Card className="p-6">
          <CardContent className="p-0">
            <h2 className="mb-4 font-display text-lg font-bold">Account details</h2>
            <ProfileForm
              initialFullName={profile?.full_name ?? ""}
              initialPhone={profile?.phone ?? ""}
              initialLocale={(profile?.preferred_locale as "en" | "ar") ?? locale}
            />
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
}
