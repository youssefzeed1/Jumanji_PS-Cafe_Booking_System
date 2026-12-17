"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FormField } from "@/components/auth/form-field";
import { updateProfile } from "@/lib/auth/actions";
import { profileSchema } from "@/lib/auth/schemas";

export function ProfileForm({
  initialFullName,
  initialPhone,
  initialLocale,
}: {
  initialFullName: string;
  initialPhone: string;
  initialLocale: "en" | "ar";
}) {
  const [fullName, setFullName] = useState(initialFullName);
  const [phone, setPhone] = useState(initialPhone);
  const [preferredLocale, setPreferredLocale] = useState<"en" | "ar">(initialLocale);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const parsed = profileSchema.safeParse({ fullName, phone, preferredLocale });
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((i) => (fieldErrors[i.path[0] as string] = i.message));
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    const result = await updateProfile(parsed.data);
    setSubmitting(false);

    if (result.ok) {
      toast.success("Profile updated.");
    } else {
      toast.error(result.error);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormField
        id="fullName"
        label="Full name"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        error={errors.fullName}
      />
      <FormField
        id="phone"
        label="Phone (optional)"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={errors.phone}
      />
      <div>
        <label className="mb-1.5 block text-xs font-semibold text-muted">Preferred language</label>
        <div className="flex gap-2">
          {(["en", "ar"] as const).map((loc) => (
            <button
              type="button"
              key={loc}
              onClick={() => setPreferredLocale(loc)}
              className={`flex-1 rounded-md border px-3 py-2.5 text-sm font-semibold transition-colors ${
                preferredLocale === loc
                  ? "border-jumanji-red bg-surface-elevated text-jumanji-yellow"
                  : "border-border text-muted hover:border-jumanji-red/40"
              }`}
            >
              {loc === "en" ? "English" : "العربية"}
            </button>
          ))}
        </div>
      </div>
      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving…" : "Save changes"}
      </Button>
    </form>
  );
}
