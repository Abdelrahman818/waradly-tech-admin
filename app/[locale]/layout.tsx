import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ThemeBootstrap from "@/components/providers/ThemeBootstrap";
import { isLocale, locales } from "@/lib/i18n/locale";
import fontVariables from "../../../frontend/app/fonts";
import "../../../frontend/styles/globals.css";
import "../../styles/admin.css";

export const metadata: Metadata = {
  title: {
    default: "WaradlyTech Admin",
    template: "%s | WaradlyTech Admin",
  },
  description: "WaradlyTech marketplace administration.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function AdminLocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${fontVariables} light`}
      suppressHydrationWarning
    >
      <body>
        <ThemeBootstrap />
        {children}
      </body>
    </html>
  );
}
