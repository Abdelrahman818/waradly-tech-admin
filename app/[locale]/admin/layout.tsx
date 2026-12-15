import AdminWorkspaceLayout from "../../../components/AdminWorkspaceLayout";

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <AdminWorkspaceLayout>{children}</AdminWorkspaceLayout>;
}
