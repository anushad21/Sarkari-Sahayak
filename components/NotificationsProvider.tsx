"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { NoticeItem, NoticesApiResponse } from "@/lib/notices";

const READ_STORAGE_KEY = "sarkari_sahayak_read_notices_v1";
const DISMISSED_BANNER_KEY = "sarkari_sahayak_dismissed_banner_v1";

interface NotificationsContextValue {
  notices: NoticeItem[];
  loading: boolean;
  source: "pib+curated" | "fallback" | null;
  feedError: string | null;
  readIds: string[];
  unreadCount: number;
  urgentNotice: NoticeItem | null;
  bannerDismissed: boolean;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  dismissUrgentBanner: () => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
  const [notices, setNotices] = useState<NoticeItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [source, setSource] = useState<"pib+curated" | "fallback" | null>(null);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [readIds, setReadIds] = useState<string[]>([]);
  const [dismissedBannerId, setDismissedBannerId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedRead = localStorage.getItem(READ_STORAGE_KEY);
      if (savedRead) {
        const parsed = JSON.parse(savedRead);
        if (Array.isArray(parsed)) setReadIds(parsed);
      }
      const savedDismissed = localStorage.getItem(DISMISSED_BANNER_KEY);
      if (savedDismissed) setDismissedBannerId(savedDismissed);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }

    let cancelled = false;
    fetch("/api/notices")
      .then((res) => res.json())
      .then((data: NoticesApiResponse) => {
        if (cancelled) return;
        setNotices(Array.isArray(data.notices) ? data.notices : []);
        setSource(data.source || "fallback");
        setFeedError(data.feed_error || null);
      })
      .catch(() => {
        if (cancelled) return;
        setNotices([]);
        setSource("fallback");
        setFeedError("Could not load notices right now.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      try {
        localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const markAllRead = useCallback(() => {
    const allIds = notices.map((n) => n.id);
    setReadIds(allIds);
    try {
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(allIds));
    } catch {
      // Ignore storage errors
    }
  }, [notices]);

  const urgentNotice =
    notices.find((n) => n.urgent) ||
    notices.find((n) => n.type === "Important") ||
    null;

  const dismissUrgentBanner = useCallback(() => {
    if (!urgentNotice) return;
    setDismissedBannerId(urgentNotice.id);
    try {
      localStorage.setItem(DISMISSED_BANNER_KEY, urgentNotice.id);
    } catch {
      // Ignore storage errors
    }
  }, [urgentNotice]);

  const unreadCount = notices.filter((n) => !readIds.includes(n.id)).length;
  const bannerDismissed = !!urgentNotice && dismissedBannerId === urgentNotice.id;

  return (
    <NotificationsContext.Provider
      value={{
        notices,
        loading,
        source,
        feedError,
        readIds,
        unreadCount,
        urgentNotice,
        bannerDismissed,
        markAsRead,
        markAllRead,
        dismissUrgentBanner,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error("useNotifications must be used inside NotificationsProvider");
  }
  return ctx;
}
