"use client";

import Link from "next/link";
import { useNotifications } from "@/components/NotificationsProvider";

export function UrgentBanner() {
  const { urgentNotice, bannerDismissed, dismissUrgentBanner } = useNotifications();

  if (!urgentNotice || bannerDismissed) return null;

  return (
    <div
      role="status"
      className="bg-[#111827] dark:bg-[#1E293B] text-white border-b border-[#D96B00] px-4 py-2 text-xs sm:text-sm"
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-block bg-[#D96B00] text-white font-bold uppercase text-[11px] px-1.5 py-0.5 shrink-0">
            Important
          </span>
          <a
            href={urgentNotice.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="truncate underline-offset-2 hover:underline font-medium"
          >
            {urgentNotice.title}
          </a>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/updates"
            className="hidden sm:inline font-bold text-[#FDBA74] hover:underline focus:outline focus:outline-2 focus:outline-[#D96B00]"
          >
            All updates
          </Link>
          <button
            type="button"
            onClick={dismissUrgentBanner}
            aria-label="Dismiss urgent notice"
            className="px-2 py-0.5 border border-[#6B7280] text-white hover:bg-[#D96B00] hover:border-[#D96B00] font-bold cursor-pointer focus:outline focus:outline-2 focus:outline-[#D96B00]"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
