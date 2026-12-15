import type { Metadata } from "next";
import ThemeBootstrap from "@/components/providers/ThemeBootstrap";
import fontVariables from "../../../frontend/app/fonts";
import "../../../frontend/styles/globals.css";

export const metadata: Metadata = {
  title: "WaradlyTech Admin",
  description: "WaradlyTech marketplace administration.",
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${fontVariables} light`} suppressHydrationWarning>
      <body>
        <ThemeBootstrap />
        {children}
      </body>
    </html>
  );
}
