"use client";

import { usePathname } from "next/navigation";
import { AuthSessionProvider, useAuthSession } from "@/components/app/AuthSessionProvider";
import RoleProtectedRoute from "../../frontend/components/app/RoleProtectedRoute";
import SignOutButton from "@/components/app/SignOutButton";
import LocaleSwitcher from "@/components/storefront/LocaleSwitcher";
import { adminRoutes } from "../lib/admin-routes";

function AdminWorkspace({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const session = useAuthSession();
  const segments = pathname.split("/").filter(Boolean);
  const locale = segments[0] === "ar" ? "ar" : "en";
  const isArabic = locale === "ar";

  return (
    <RoleProtectedRoute
      fallbackHref={`/${locale}/login`}
      locale={locale}
      role="admin"
      session={session}
    >
      <div className="workspace-layout">
        <aside className="workspace-sidebar">
          <a className="workspace-sidebar__brand" href={`/${locale}/admin/dashboard`}>
            WaradlyTech
          </a>
          <p className="workspace-sidebar__label">
            {isArabic ? "الإدارة" : "Administration"}
          </p>
          <nav aria-label={isArabic ? "التنقل الإداري" : "Admin navigation"}>
            {adminRoutes.map((route) => {
              const href = `/${locale}${route.path}`;
              const active = pathname === href;
              return (
                <a
                  aria-current={active ? "page" : undefined}
                  className="workspace-sidebar__link"
                  href={href}
                  key={route.key}
                >
                  {isArabic ? route.titleAr : route.title}
                </a>
              );
            })}
          </nav>
        </aside>
        <div className="workspace-layout__content">
          <div className="workspace-topbar">
            <LocaleSwitcher locale={locale} />
            <SignOutButton locale={locale} />
          </div>
          {children}
        </div>
      </div>
    </RoleProtectedRoute>
  );
}

export default function AdminWorkspaceLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <AuthSessionProvider>
      <AdminWorkspace>{children}</AdminWorkspace>
    </AuthSessionProvider>
  );
}
