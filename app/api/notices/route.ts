import { NextResponse } from "next/server";
import rawCuratedNotices from "@/data/notices.json";
import {
  NoticeItem,
  NoticeType,
  NoticesApiResponse,
  parsePibRss,
} from "@/lib/notices";

const PIB_RSS_URL = "https://pib.gov.in/RssMain.aspx?ModId=6&Lang=1&Regid=1";
const ONE_HOUR_MS = 60 * 60 * 1000;

export const revalidate = 3600;

interface CuratedNoticeRaw {
  id: string;
  title: string;
  type: NoticeType;
  date: string;
  source_url: string;
  summary?: string;
  urgent?: boolean;
}

let memoryCache: {
  timestamp: number;
  payload: NoticesApiResponse;
} | null = null;

function getCuratedNotices(): NoticeItem[] {
  return (rawCuratedNotices as CuratedNoticeRaw[]).map((item) => ({
    ...item,
    origin: "curated" as const,
  }));
}

function mergeAndSortNotices(curated: NoticeItem[], pib: NoticeItem[]): NoticeItem[] {
  const seen = new Set<string>();
  const combined: NoticeItem[] = [];

  for (const item of [...curated, ...pib]) {
    const key = `${item.title.toLowerCase().trim()}|${item.source_url.toLowerCase().trim()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    combined.push(item);
  }

  return combined.sort((a, b) => {
    const dateA = new Date(a.date).getTime() || 0;
    const dateB = new Date(b.date).getTime() || 0;
    return dateB - dateA;
  });
}

export async function GET() {
  const now = Date.now();

  if (memoryCache && now - memoryCache.timestamp < ONE_HOUR_MS) {
    return NextResponse.json(memoryCache.payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  }

  const curated = getCuratedNotices();

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const response = await fetch(PIB_RSS_URL, {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        "User-Agent": "SarkariSahayak/1.0 (Informational Scheme Updater)",
      },
    });

    clearTimeout(timeout);

    if (!response.ok) {
      throw new Error(`PIB RSS returned HTTP ${response.status}`);
    }

    const xml = await response.text();
    const pibNotices = parsePibRss(xml, 15);

    const payload: NoticesApiResponse = {
      notices: mergeAndSortNotices(curated, pibNotices),
      source: "pib+curated",
      cached_at: new Date().toISOString(),
    };

    memoryCache = { timestamp: now, payload };

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch (err: unknown) {
    const error = err as Error;
    console.warn("PIB RSS feed unavailable, falling back to notices.json:", error.message);

    const fallbackPayload: NoticesApiResponse = {
      notices: mergeAndSortNotices(curated, []),
      source: "fallback",
      cached_at: new Date().toISOString(),
      feed_error: "Live PIB feed is temporarily unavailable. Showing curated updates.",
    };

    // Short-cache fallback? Actually cache for 5 min so transient failures recover, or 1 hr per spec.
    memoryCache = { timestamp: now - (ONE_HOUR_MS - 5 * 60 * 1000), payload: fallbackPayload };

    return NextResponse.json(fallbackPayload, {
      headers: {
        "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
      },
    });
  }
}
