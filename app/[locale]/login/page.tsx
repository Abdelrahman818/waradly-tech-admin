import AuthForm from "@/components/app/AuthForm";
import type { Locale } from "@/lib/i18n/locale";

export default async function AdminLoginPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  return (
    <div className="admin-login-page">
      <AuthForm adminOnly locale={locale} mode="login" />
    </div>
  );
}
