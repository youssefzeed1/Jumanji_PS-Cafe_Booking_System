"use client";

import { useState } from "react";
import { useLocale } from "next-intl";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { resendVerificationEmail } from "@/lib/auth/actions";

export function ResendVerification({ email }: { email: string }) {
  const [submitting, setSubmitting] = useState(false);
  const locale = useLocale() as "en" | "ar";

  async function handleResend() {
    setSubmitting(true);
    const result = await resendVerificationEmail(email, locale);
    setSubmitting(false);
    toast[result.ok ? "success" : "error"](
      result.ok ? "Verification email resent." : "Could not resend right now."
    );
  }

  return (
    <Button variant="outline" size="sm" onClick={handleResend} disabled={submitting || !email}>
      {submitting ? "Sending…" : "Resend email"}
    </Button>
  );
}
