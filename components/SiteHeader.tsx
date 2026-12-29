"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NotificationBell } from "@/components/NotificationBell";
import { UrgentBanner } from "@/components/UrgentBanner";

const THEME_STORAGE_KEY = "sarkari_sahayak_theme";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/schemes", label: "Find Schemes" },
  { href: "/help", label: "Get Help" },
  { href: "/updates", label: "Updates" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="w-full">
      <header className="bg-[#0B3D91] text-white border-b-2 border-[#D96B00]">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-3">
          {/* Top row: Brand + Controls */}
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="flex items-center gap-3 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
            >
              <span
                aria-hidden="true"
                className="w-9 h-9 bg-white text-[#0B3D91] font-extrabold text-sm flex items-center justify-center border border-white shrink-0"
              >
                SS
              </span>
              <span className="leading-tight">
                <span className="block text-lg sm:text-xl font-extrabold tracking-tight">
                  Sarkari Sahayak
                </span>
                <span className="block text-[11px] text-[#DBEAFE] font-medium">
                  Not an official government website
                </span>
              </span>
            </Link>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
                className="px-3 py-2 border border-white/60 bg-[#082D6B] hover:bg-[#062252] text-white text-xs font-bold uppercase tracking-wider cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
              >
                {mounted ? (dark ? "Light" : "Dark") : "Theme"}
              </button>
              <NotificationBell />
            </div>
          </div>

          {/* Flat Nav Row */}
          <nav
            aria-label="Primary navigation"
            className="flex flex-wrap gap-1 border-t border-white/20 pt-2"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-1.5 text-sm font-bold border ${
                    isActive
                      ? "bg-white text-[#0B3D91] border-white"
                      : "bg-[#0B3D91] text-white border-transparent hover:bg-[#082D6B] hover:border-white/40"
                  } focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <UrgentBanner />
    </div>
  );
}
