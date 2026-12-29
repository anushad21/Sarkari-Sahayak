"use client";

import { useState } from "react";
import Link from "next/link";
import { useNotifications } from "@/components/NotificationsProvider";
import type { NoticeType } from "@/lib/notices";

const FILTER_OPTIONS: ("All" | NoticeType)[] = [
  "All",
  "Important",
  "New scheme",
  "Change",
];

export default function UpdatesPage() {
  const { notices, loading, source, feedError, readIds, markAsRead, markAllRead } =
    useNotifications();
  const [filter, setFilter] = useState<"All" | NoticeType>("All");

  const filtered =
    filter === "All" ? notices : notices.filter((n) => n.type === filter);

  return (
    <main className="max-w-4xl mx-auto w-full px-4 py-8 space-y-6">
      <div className="border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1 mb-2">
            Updates
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
            Scheme Notices &amp; Updates
          </h1>
          <p className="mt-2 text-base text-[#374151] dark:text-[#CBD5E1]">
            Hand-written scheme reminders combined with scheme-related updates from the official PIB press feed (cached for 1 hour).
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-bold text-[#0B3D91] dark:text-[#7AB0FF] border border-[#0B3D91] dark:border-[#7AB0FF] px-3 py-2 hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#7AB0FF] dark:hover:text-[#0F141C] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] shrink-0 self-start sm:self-auto"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Feed source info & fallback notice */}
      <div className="flex flex-wrap items-center justify-between gap-3 border border-[#C9CDD4] dark:border-[#2E3A4B] bg-white dark:bg-[#161D28] px-4 py-3 text-sm">
        <div className="text-[#374151] dark:text-[#CBD5E1]">
          {loading ? (
            "Loading latest notices..."
          ) : source === "pib+curated" ? (
            <span>
              <strong>Status:</strong> Showing live PIB scheme feed + curated notices.
            </span>
          ) : (
            <span>
              <strong>Status:</strong> {feedError || "Showing curated notices from local list."}
            </span>
          )}
        </div>
        {notices.length > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="text-xs font-bold text-[#0B3D91] dark:text-[#7AB0FF] border border-[#0B3D91] dark:border-[#7AB0FF] px-3 py-1.5 hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#7AB0FF] dark:hover:text-[#0F141C] cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Type filter bar */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter updates by type">
        {FILTER_OPTIONS.map((opt) => {
          const active = filter === opt;
          return (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(opt)}
              className={`px-4 py-2 text-sm font-bold border cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] ${
                active
                  ? "bg-[#0B3D91] text-white border-[#0B3D91]"
                  : "bg-white dark:bg-[#161D28] text-[#111827] dark:text-[#F3F4F6] border-[#C9CDD4] dark:border-[#2E3A4B] hover:border-[#0B3D91] dark:hover:border-[#7AB0FF]"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Notices List */}
      {loading ? (
        <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] bg-white dark:bg-[#161D28] p-8 text-center text-[#374151] dark:text-[#CBD5E1]">
          Loading updates...
        </div>
      ) : filtered.length === 0 ? (
        <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] bg-white dark:bg-[#161D28] p-8 text-center text-[#374151] dark:text-[#CBD5E1]">
          No updates found in this category.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((notice) => {
            const isUnread = !readIds.includes(notice.id);
            const badgeStyle =
              notice.type === "Important"
                ? "bg-[#D96B00] text-white"
                : notice.type === "New scheme"
                ? "bg-[#0B3D91] text-white"
                : "bg-[#374151] text-white";

            return (
              <article
                key={notice.id}
                className={`bg-white dark:bg-[#161D28] border border-[#C9CDD4] dark:border-[#2E3A4B] p-5 ${
                  isUnread ? "border-l-4 border-l-[#D96B00]" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-bold uppercase px-2 py-0.5 ${badgeStyle}`}>
                      {notice.type}
                    </span>
                    <span className="text-xs font-semibold uppercase text-[#4B5563] dark:text-[#CBD5E1] border border-[#C9CDD4] dark:border-[#2E3A4B] px-1.5 py-0.5">
                      {notice.origin === "pib" ? "PIB Feed" : "Curated"}
                    </span>
                    {isUnread && (
                      <span className="text-xs font-bold text-[#9A3412] dark:text-[#FFB36B]">
                        • Unread
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-medium text-[#4B5563] dark:text-[#CBD5E1]">
                    {notice.date}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-[#111827] dark:text-[#F3F4F6]">
                  {notice.title}
                </h2>
                {notice.summary && (
                  <p className="mt-1.5 text-sm text-[#374151] dark:text-[#CBD5E1]">
                    {notice.summary}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#E5E7EB] dark:border-[#2E3A4B]">
                  <a
                    href={notice.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => markAsRead(notice.id)}
                    className="inline-block px-4 py-2 bg-[#0B3D91] hover:bg-[#082D6B] text-white text-sm font-bold border border-[#0B3D91] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
                  >
                    Open Source Link ↗
                  </a>
                  {isUnread && (
                    <button
                      type="button"
                      onClick={() => markAsRead(notice.id)}
                      className="text-xs font-bold text-[#374151] dark:text-[#CBD5E1] hover:underline cursor-pointer focus:outline focus:outline-2 focus:outline-[#D96B00]"
                    >
                      Mark as read
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}
