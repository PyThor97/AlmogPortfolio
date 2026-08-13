import { redirect } from "next/navigation";
import { defaultLocale } from "@/i18n/config";

/** Fallback for when middleware doesn't run (e.g. a static host). */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
