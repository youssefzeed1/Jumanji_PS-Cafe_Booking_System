import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";

/**
 * Every Supabase auth email (signup confirmation, password recovery)
 * should link here: /auth/confirm?token_hash=...&type=...&next=...
 * Configure this in the Supabase dashboard under
 * Authentication → Email Templates, replacing {{ .ConfirmationURL }}
 * with a link built from {{ .TokenHash }} and {{ .Type }}.
 */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const token_hash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = searchParams.get("next") ?? "/en/profile";

  if (token_hash && type) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash });

    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  // Invalid or expired link
  const locale = next.split("/")[1] || "en";
  return NextResponse.redirect(`${origin}/${locale}/login?error=invalid_link`);
}
