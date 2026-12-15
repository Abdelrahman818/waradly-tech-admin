import { notFound } from "next/navigation";
import ApplicationPage from "@/components/app/ApplicationPage";
import { adminRoutes } from "../../../../lib/admin-routes";

export const dynamicParams = false;

export function generateStaticParams() {
  return adminRoutes.map((route) => ({
    section: route.path.slice(route.path.lastIndexOf("/") + 1),
  }));
}

export default async function AdminSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!adminRoutes.some((route) => route.path.endsWith(`/${section}`))) {
    notFound();
  }

  return <ApplicationPage routes={adminRoutes} />;
}
