import type { Metadata } from "next";
import "./globals.css";
import { NotificationsProvider } from "@/components/NotificationsProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Sarkari Sahayak — Citizen Scheme Finder & Grievance Guide",
  description:
    "Independent informational tool to find government welfare schemes, official grievance portals, and scheme updates. Not an official government website.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sarkari_sahayak_theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6] antialiased">
        <NotificationsProvider>
          <SiteHeader />
          <div className="flex-1 w-full">{children}</div>
          <SiteFooter />
        </NotificationsProvider>
      </body>
    </html>
  );
}
