import grievancesData from "@/data/grievances.json";

export type GrievanceId =
  | "central"
  | "maharashtra"
  | "consumer"
  | "cyber"
  | "emergency"
  | "other";

export interface OfficeAddress {
  label: string;
  address: string;
  source_url: string;
  last_verified: string;
}

export interface GrievanceRoute {
  id: GrievanceId;
  category: string;
  labels: {
    English: string;
    Hindi: string;
    Marathi: string;
  };
  where_to_complain: string;
  official_url: string | null;
  helpline: string | null;
  office_address: OfficeAddress | null;
  source_url: string | null;
  last_verified: string;
  documents: string[];
  steps: string[];
  if_unresolved: string[];
  keywords: {
    en: string[];
    hi: string[];
    mr: string[];
  };
}

export const GRIEVANCE_ROUTES = grievancesData as GrievanceRoute[];

export interface GrievanceMatchResult {
  matched: GrievanceRoute | null;
  ambiguous: boolean;
  candidates: GrievanceRoute[];
  matchedKeywords: string[];
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:"'()\[\]{}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function containsKeyword(normalizedInput: string, keyword: string): boolean {
  const kw = keyword.toLowerCase().trim();
  if (!kw) return false;

  // For short ASCII keywords (<= 3 chars like "pf", "mrp", "otp", "upi", "112"),
  // require token boundaries so we avoid false positives inside longer words.
  const isShortAscii = /^[a-z0-9]{1,3}$/.test(kw);
  if (isShortAscii) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|\\s)${escaped}(\\s|$)`).test(normalizedInput);
  }

  return normalizedInput.includes(kw);
}

/**
 * Pure local keyword matcher for English, Hindi, and Marathi.
 * Never logs, transmits, or persists user issue text.
 * If no keywords match or multiple categories tie closely, returns ambiguous=true
 * so the UI asks the user to pick a category explicitly.
 */
export function matchGrievanceByKeywords(rawInput: string): GrievanceMatchResult {
  const normalized = normalizeText(rawInput);

  if (!normalized || normalized.length < 2) {
    return { matched: null, ambiguous: true, candidates: [], matchedKeywords: [] };
  }

  const scored: { route: GrievanceRoute; score: number; keywords: string[] }[] = [];

  for (const route of GRIEVANCE_ROUTES) {
    if (route.id === "other") continue;

    const allKeywords = Array.from(
      new Set([
        ...route.keywords.en,
        ...route.keywords.hi,
        ...route.keywords.mr,
      ].map((k) => k.toLowerCase().trim()))
    );

    const hits: string[] = [];
    let score = 0;

    for (const kw of allKeywords) {
      if (containsKeyword(normalized, kw)) {
        hits.push(kw);
        // Slightly higher weight for multi-word phrases and emergency/cyber exact hits
        score += kw.includes(" ") ? 2 : 1;
      }
    }

    if (score > 0) {
      scored.push({ route, score, keywords: hits });
    }
  }

  if (scored.length === 0) {
    return { matched: null, ambiguous: true, candidates: [], matchedKeywords: [] };
  }

  scored.sort((a, b) => b.score - a.score);

  const top = scored[0];
  const second = scored[1];

  // If emergency or cyber fraud hits strongly alongside nothing stronger, still handle ties safely.
  if (second && second.score === top.score) {
    return {
      matched: null,
      ambiguous: true,
      candidates: scored.filter((s) => s.score === top.score).map((s) => s.route),
      matchedKeywords: top.keywords,
    };
  }

  return {
    matched: top.route,
    ambiguous: false,
    candidates: [top.route],
    matchedKeywords: top.keywords,
  };
}

export function getGrievanceById(id: string): GrievanceRoute | undefined {
  return GRIEVANCE_ROUTES.find((r) => r.id === id);
}
