import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sarkari Sahayak - Find Your Government Schemes",
  description: "Find government welfare schemes you are eligible for in your language.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
