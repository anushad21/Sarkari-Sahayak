"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useNotifications } from "@/components/NotificationsProvider";

export function NotificationBell() {
  const { notices, unreadCount, readIds, markAsRead, markAllRead, source } =
    useNotifications();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const preview = notices.slice(0, 5);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Notifications (${unreadCount} unread)`}
        aria-expanded={open}
        className="relative px-2.5 py-2 border border-white/60 bg-[#082D6B] hover:bg-[#062252] text-white flex items-center gap-1.5 cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        {unreadCount > 0 && (
          <span className="bg-[#D96B00] text-white text-[11px] font-bold px-1.5 py-0.5 leading-none min-w-[18px] text-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Recent notices"
          className="fixed sm:absolute left-4 right-4 sm:left-auto sm:right-0 top-16 sm:top-full mt-1 sm:w-96 bg-white dark:bg-[#161D28] text-[#111827] dark:text-[#F3F4F6] border border-[#111827] dark:border-[#CBD5E1] z-50"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#C9CDD4] dark:border-[#2E3A4B] bg-[#F7F7F5] dark:bg-[#0F141C]">
            <span className="font-bold text-sm uppercase tracking-wider">
              Updates ({unreadCount} unread)
            </span>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={markAllRead}
                className="text-xs font-bold text-[#0B3D91] dark:text-[#7AB0FF] hover:underline cursor-pointer focus:outline focus:outline-2 focus:outline-[#D96B00]"
              >
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-[#C9CDD4] dark:divide-[#2E3A4B]">
            {preview.length === 0 ? (
              <p className="p-4 text-sm text-[#4B5563] dark:text-[#CBD5E1]">
                No notices available right now.
              </p>
            ) : (
              preview.map((notice) => {
                const isUnread = !readIds.includes(notice.id);
                return (
                  <div
                    key={notice.id}
                    className={`p-3 ${
                      isUnread
                        ? "border-l-4 border-l-[#D96B00] bg-[#FFFBEB] dark:bg-[#1F242D]"
                        : "bg-white dark:bg-[#161D28]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase mb-1">
                      <span
                        className={
                          notice.type === "Important"
                            ? "text-[#9A3412] dark:text-[#FFB36B]"
                            : notice.type === "New scheme"
                            ? "text-[#0B3D91] dark:text-[#7AB0FF]"
                            : "text-[#374151] dark:text-[#CBD5E1]"
                        }
                      >
                        {notice.type}
                      </span>
                      <span className="text-[#4B5563] dark:text-[#CBD5E1] font-normal">
                        {notice.date}
                      </span>
                    </div>
                    <a
                      href={notice.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => markAsRead(notice.id)}
                      className="block text-sm font-semibold hover:underline text-[#111827] dark:text-[#F3F4F6]"
                    >
                      {notice.title}
                    </a>
                  </div>
                );
              })
            )}
          </div>

          <div className="flex items-center justify-between px-4 py-2.5 border-t border-[#C9CDD4] dark:border-[#2E3A4B] bg-[#F7F7F5] dark:bg-[#0F141C] text-xs">
            <span className="text-[#4B5563] dark:text-[#CBD5E1]">
              {source === "pib+curated" ? "PIB + curated" : "Curated list"}
            </span>
            <Link
              href="/updates"
              onClick={() => setOpen(false)}
              className="font-bold text-[#0B3D91] dark:text-[#7AB0FF] hover:underline"
            >
              View all updates →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
