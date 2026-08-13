import Link from "next/link";
import { defaultLocale } from "@/i18n/config";
import "./globals.css";

/**
 * The root layout is a pass-through, so the global 404 has to bring its own
 * <html>/<body>.
 */
export default function NotFound() {
  return (
    <html lang={defaultLocale}>
      <body>
        <main className="grid min-h-screen place-items-center px-6 text-center">
          <div>
            <p className="text-7xl font-extrabold tracking-tight text-gradient">404</p>
            <p className="mt-4 text-lg text-fg-muted">
              This page doesn&apos;t exist.
            </p>
            <Link
              href={`/${defaultLocale}`}
              className="mt-8 inline-flex rounded-full bg-gradient-to-r from-accent to-accent-2 px-6 py-3 text-sm font-semibold text-white"
            >
              Back home
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
