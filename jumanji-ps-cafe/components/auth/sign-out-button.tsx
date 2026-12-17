"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { signOut } from "@/lib/auth/actions";
import { useLocalePath } from "@/hooks/use-locale-path";

export function SignOutButton({ className }: { className?: string }) {
  const router = useRouter();
  const localePath = useLocalePath();

  async function handleSignOut() {
    await signOut();
    router.push(localePath("/"));
    router.refresh();
  }

  return (
    <Button variant="outline" size="sm" onClick={handleSignOut} className={className}>
      <LogOut className="h-4 w-4" />
      Sign out
    </Button>
  );
}
