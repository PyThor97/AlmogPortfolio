import type { ReactNode } from "react";

/**
 * The real <html>/<body> live in app/[locale]/layout.tsx, because only that
 * layout knows the language and text direction. This root is a pass-through.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
