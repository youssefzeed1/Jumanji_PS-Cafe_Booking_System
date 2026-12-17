import Link from "next/link";
import { Logo } from "@/components/brand/logo";

export function AuthCard({
  title,
  subtitle,
  children,
  footer,
  localePath,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  localePath: (path: string) => string;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-16">
      <div className="w-full max-w-sm">
        <Link href={localePath("/")} className="mb-8 flex justify-center">
          <Logo />
        </Link>
        <div className="rounded-lg border border-border bg-surface p-8">
          <h1 className="font-display text-2xl font-bold">{title}</h1>
          {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
          <div className="mt-6">{children}</div>
        </div>
        {footer && <div className="mt-6 text-center text-sm text-muted">{footer}</div>}
      </div>
    </main>
  );
}
