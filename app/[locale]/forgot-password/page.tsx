import { ForgotPasswordForm } from "@/components/app/AuthUtilityForms";
import type { Locale } from "@/lib/i18n/locale";

export default async function AdminForgotPasswordPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return <ForgotPasswordForm locale={locale} />;
}
