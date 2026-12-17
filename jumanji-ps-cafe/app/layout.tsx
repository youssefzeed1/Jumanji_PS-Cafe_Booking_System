import type { ReactNode } from "react";

// This root layout is required by Next.js but is bypassed at runtime:
// middleware.ts redirects every request to /en or /ar, where
// app/[locale]/layout.tsx supplies the real <html>/<body>.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
