"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import schemesData from "@/data/schemes.json";
import { matchGrievanceByKeywords } from "@/lib/grievances";
import { useNotifications } from "@/components/NotificationsProvider";

interface SchemeSummary {
  id: string;
  name: string;
  benefit: string;
  official_url: string;
}

const ALL_SCHEMES = schemesData as SchemeSummary[];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const { notices, unreadCount } = useNotifications();

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return null;

    const schemes = ALL_SCHEMES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.benefit.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q)
    );

    const grievance = matchGrievanceByKeywords(q);

    const matchedNotices = notices.filter(
      (n) =>
        n.title.toLowerCase().includes(q) ||
        (n.summary || "").toLowerCase().includes(q)
    );

    return {
      schemes,
      grievance: grievance.matched,
      notices: matchedNotices.slice(0, 3),
    };
  }, [query, notices]);

  return (
    <main className="max-w-5xl mx-auto w-full px-4 py-8 sm:py-12 space-y-10">
      {/* Hero with Search */}
      <section className="bg-white dark:bg-[#161D28] border border-[#C9CDD4] dark:border-[#2E3A4B] border-t-4 border-t-[#0B3D91] p-6 sm:p-10">
        <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 mb-4">
          Citizen Guide
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#111827] dark:text-[#F3F4F6] leading-tight max-w-3xl">
          Find welfare schemes, complaint portals, and public updates.
        </h1>
        <p className="mt-3 text-base sm:text-lg text-[#374151] dark:text-[#CBD5E1] max-w-2xl">
          Simple, verified links for Indian citizens — including gig workers, farmers, and rural families. Not an official government website.
        </p>

        {/* Hero Search Bar */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-6 flex flex-col sm:flex-row gap-2 max-w-2xl"
          role="search"
          aria-label="Search schemes, help topics, and updates"
        >
          <label htmlFor="home-search" className="sr-only">
            Search schemes, complaint topics, or updates
          </label>
          <input
            id="home-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search schemes (PM-KISAN, e-Shram) or issues (cyber fraud, refund)..."
            className="flex-1 p-3.5 text-base border border-[#111827] dark:border-[#CBD5E1] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6] placeholder-[#6B7280] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="px-6 py-3.5 bg-[#111827] hover:bg-[#374151] text-white font-bold text-base border border-[#111827] cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
            >
              Clear
            </button>
          ) : (
            <Link
              href="/schemes"
              className="px-6 py-3.5 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-bold text-base border border-[#0B3D91] text-center focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
            >
              Find Schemes
            </Link>
          )}
        </form>

        {/* Live Search Results Panel */}
        {searchResults && (
          <div className="mt-4 border border-[#0B3D91] dark:border-[#7AB0FF] bg-[#F7F7F5] dark:bg-[#0F141C] p-4 space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#374151] dark:text-[#CBD5E1]">
              Search results (do not type Aadhaar, bank, or OTP details)
            </p>

            {searchResults.schemes.length === 0 &&
              !searchResults.grievance &&
              searchResults.notices.length === 0 && (
                <p className="text-sm text-[#374151] dark:text-[#CBD5E1]">
                  No quick matches found. Try{" "}
                  <Link href="/schemes" className="underline font-bold text-[#0B3D91] dark:text-[#7AB0FF]">
                    Find Schemes
                  </Link>{" "}
                  or{" "}
                  <Link href="/help" className="underline font-bold text-[#0B3D91] dark:text-[#7AB0FF]">
                    Get Help
                  </Link>
                  .
                </p>
              )}

            {searchResults.grievance && (
              <div className="border-t border-[#C9CDD4] dark:border-[#2E3A4B] pt-3">
                <p className="text-xs font-bold uppercase text-[#9A3412] dark:text-[#FFB36B] mb-1">
                  Grievance Route Match
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <span className="font-bold text-sm text-[#111827] dark:text-[#F3F4F6]">
                    {searchResults.grievance.category}
                    {searchResults.grievance.helpline
                      ? ` — Helpline ${searchResults.grievance.helpline}`
                      : ""}
                  </span>
                  <Link
                    href="/help"
                    className="text-sm font-bold text-[#0B3D91] dark:text-[#7AB0FF] hover:underline"
                  >
                    Open Get Help →
                  </Link>
                </div>
              </div>
            )}

            {searchResults.schemes.length > 0 && (
              <div className="border-t border-[#C9CDD4] dark:border-[#2E3A4B] pt-3 space-y-2">
                <p className="text-xs font-bold uppercase text-[#0B3D91] dark:text-[#7AB0FF]">
                  Matching Schemes ({searchResults.schemes.length})
                </p>
                {searchResults.schemes.map((scheme) => (
                  <div
                    key={scheme.id}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-sm"
                  >
                    <span className="font-bold text-[#111827] dark:text-[#F3F4F6]">
                      {scheme.name}
                    </span>
                    <a
                      href={scheme.official_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B3D91] dark:text-[#7AB0FF] font-semibold hover:underline shrink-0"
                    >
                      Official Site ↗
                    </a>
                  </div>
                ))}
              </div>
            )}

            {searchResults.notices.length > 0 && (
              <div className="border-t border-[#C9CDD4] dark:border-[#2E3A4B] pt-3 space-y-1.5">
                <p className="text-xs font-bold uppercase text-[#374151] dark:text-[#CBD5E1]">
                  Matching Updates ({searchResults.notices.length})
                </p>
                {searchResults.notices.map((notice) => (
                  <div key={notice.id} className="text-sm">
                    <a
                      href={notice.source_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#111827] dark:text-[#F3F4F6] hover:underline"
                    >
                      {notice.title} ↗
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Three Square-Edged Blocks */}
      <section
        aria-label="Main sections"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {/* Block 1: Find Schemes */}
        <Link
          href="/schemes"
          className="group bg-white dark:bg-[#161D28] border border-[#111827] dark:border-[#CBD5E1] border-t-4 border-t-[#0B3D91] hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#0B3D91] p-6 flex flex-col justify-between min-h-[220px] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
        >
          <div>
            <span className="inline-block bg-[#0B3D91] group-hover:bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1 mb-4">
              01
            </span>
            <h2 className="text-2xl font-extrabold text-[#111827] dark:text-[#F3F4F6] group-hover:text-white">
              Find Schemes
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1] group-hover:text-[#E5E7EB]">
              Answer 5 simple questions to match 8 central government welfare schemes in 8 Indian languages.
            </p>
          </div>
          <span className="mt-6 text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] group-hover:text-white">
            Start matching →
          </span>
        </Link>

        {/* Block 2: Get Help */}
        <Link
          href="/help"
          className="group bg-white dark:bg-[#161D28] border border-[#111827] dark:border-[#CBD5E1] border-t-4 border-t-[#D96B00] hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#0B3D91] p-6 flex flex-col justify-between min-h-[220px] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
        >
          <div>
            <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1 mb-4">
              02
            </span>
            <h2 className="text-2xl font-extrabold text-[#111827] dark:text-[#F3F4F6] group-hover:text-white">
              Get Help
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1] group-hover:text-[#E5E7EB]">
              Where to complain for central, Maharashtra, consumer (1915), cyber fraud (1930), and emergency (112) issues.
            </p>
          </div>
          <span className="mt-6 text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] group-hover:text-white">
            Open grievance guide →
          </span>
        </Link>

        {/* Block 3: Updates */}
        <Link
          href="/updates"
          className="group bg-white dark:bg-[#161D28] border border-[#111827] dark:border-[#CBD5E1] border-t-4 border-t-[#0B3D91] hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#0B3D91] p-6 flex flex-col justify-between min-h-[220px] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="inline-block bg-[#0B3D91] group-hover:bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1">
                03
              </span>
              {unreadCount > 0 && (
                <span className="inline-block bg-[#D96B00] text-white text-xs font-bold px-2 py-1">
                  {unreadCount} new
                </span>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-[#111827] dark:text-[#F3F4F6] group-hover:text-white">
              Updates
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1] group-hover:text-[#E5E7EB]">
              Read curated reminders and scheme-related updates from the official PIB press feed.
            </p>
          </div>
          <span className="mt-6 text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] group-hover:text-white">
            View notices →
          </span>
        </Link>
      </section>
    </main>
  );
}
