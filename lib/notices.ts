export type NoticeType = "New scheme" | "Change" | "Important";

export interface NoticeItem {
  id: string;
  title: string;
  type: NoticeType;
  date: string;
  source_url: string;
  summary?: string;
  urgent?: boolean;
  origin: "curated" | "pib";
}

export interface NoticesApiResponse {
  notices: NoticeItem[];
  source: "pib+curated" | "fallback";
  cached_at: string;
  feed_error?: string;
}

export const SCHEME_KEYWORDS = [
  "scheme",
  "yojana",
  "pm-kisan",
  "pm kisan",
  "kisan",
  "ayushman",
  "pm-jay",
  "pmjay",
  "pension",
  "atal pension",
  "apy",
  "svanidhi",
  "e-shram",
  "eshram",
  "maandhan",
  "pm-sym",
  "bima",
  "pmjjby",
  "pmsby",
  "insurance",
  "subsidy",
  "welfare",
  "ration",
  "mudra",
  "awas",
  "ujjwala",
  "scholarship",
  "labour",
  "worker",
  "gig",
  "dbt",
  "direct benefit",
  "beneficiary",
  "beneficiaries",
  "portal",
  "helpline",
  "grievance",
  "cpgrams",
  "cyber",
  "consumer",
];

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, num) => String.fromCharCode(Number(num)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTag(block: string, tag: string): string {
  const regex = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i");
  const match = block.match(regex);
  return match ? decodeXmlEntities(match[1]) : "";
}

export function isSchemeRelated(text: string): boolean {
  const lower = text.toLowerCase();
  return SCHEME_KEYWORDS.some((kw) => lower.includes(kw));
}

function classifyPibNotice(text: string): NoticeType {
  const lower = text.toLowerCase();
  if (
    lower.includes("launch") ||
    lower.includes("new scheme") ||
    lower.includes("rolls out") ||
    lower.includes("introduced") ||
    lower.includes("approved")
  ) {
    return "New scheme";
  }
  if (
    lower.includes("deadline") ||
    lower.includes("last date") ||
    lower.includes("advisory") ||
    lower.includes("alert") ||
    lower.includes("warning") ||
    lower.includes("important") ||
    lower.includes("mandatory")
  ) {
    return "Important";
  }
  return "Change";
}

function normalizeIsoDate(rawDate: string): string {
  if (!rawDate) return new Date().toISOString().slice(0, 10);
  const parsed = new Date(rawDate);
  if (isNaN(parsed.getTime())) return rawDate.slice(0, 10);
  return parsed.toISOString().slice(0, 10);
}

function stableIdFromUrl(url: string, title: string): string {
  const base = (url || title).toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 48);
  return `pib-${base}`;
}

export function parsePibRss(xml: string, maxItems: number = 15): NoticeItem[] {
  const itemMatches = xml.match(/<item\b[\s\S]*?<\/item>/gi) || [];
  const results: NoticeItem[] = [];

  for (const block of itemMatches) {
    const title = extractTag(block, "title");
    const link = extractTag(block, "link") || extractTag(block, "guid");
    const description = extractTag(block, "description");
    const pubDate = extractTag(block, "pubDate");

    if (!title) continue;

    const combined = `${title} ${description}`;
    if (!isSchemeRelated(combined)) continue;

    // Only allow http/https links
    const safeUrl = /^https?:\/\//i.test(link) ? link : "https://pib.gov.in/";

    results.push({
      id: stableIdFromUrl(safeUrl, title),
      title,
      type: classifyPibNotice(combined),
      date: normalizeIsoDate(pubDate),
      source_url: safeUrl,
      summary: description ? description.slice(0, 220) : undefined,
      urgent: false,
      origin: "pib",
    });

    if (results.length >= maxItems) break;
  }

  return results;
}
