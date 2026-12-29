"use client";

import { useState } from "react";
import Link from "next/link";
import {
  GRIEVANCE_ROUTES,
  GrievanceRoute,
  getGrievanceById,
  matchGrievanceByKeywords,
} from "@/lib/grievances";

export default function HelpPage() {
  const [issueText, setIssueText] = useState<string>("");
  const [selectedRoute, setSelectedRoute] = useState<GrievanceRoute | null>(null);
  const [ambiguousMessage, setAmbiguousMessage] = useState<string | null>(null);
  const [ambiguousCandidates, setAmbiguousCandidates] = useState<GrievanceRoute[]>([]);

  const handleFindRoute = (e: React.FormEvent) => {
    e.preventDefault();
    const result = matchGrievanceByKeywords(issueText);

    if (result.matched && !result.ambiguous) {
      setSelectedRoute(result.matched);
      setAmbiguousMessage(null);
      setAmbiguousCandidates([]);
      return;
    }

    setSelectedRoute(null);
    setAmbiguousCandidates(result.candidates);
    setAmbiguousMessage(
      result.candidates.length > 1
        ? "Your issue matches more than one category. Please pick the best category below:"
        : "We could not match your issue with certainty. Please pick a category below:"
    );
  };

  const handlePickCategory = (id: string) => {
    const route = getGrievanceById(id);
    if (route) {
      setSelectedRoute(route);
      setAmbiguousMessage(null);
      setAmbiguousCandidates([]);
    }
  };

  const handleClear = () => {
    setIssueText("");
    setSelectedRoute(null);
    setAmbiguousMessage(null);
    setAmbiguousCandidates([]);
  };

  return (
    <main className="max-w-4xl mx-auto w-full px-4 py-8 space-y-8">
      <div className="border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-1 mb-2">
            Get Help
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
            Grievance &amp; Complaint Guide
          </h1>
          <p className="mt-2 text-base text-[#374151] dark:text-[#CBD5E1]">
            Describe your problem in English, Hindi, or Marathi — or choose a category directly to find the official place to complain.
          </p>
        </div>
        <Link
          href="/"
          className="text-sm font-bold text-[#0B3D91] dark:text-[#7AB0FF] border border-[#0B3D91] dark:border-[#7AB0FF] px-3 py-2 hover:bg-[#0B3D91] hover:text-white dark:hover:bg-[#7AB0FF] dark:hover:text-[#0F141C] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] shrink-0 self-start sm:self-auto"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Privacy Warning */}
      <div
        role="alert"
        className="border border-[#D96B00] border-l-4 bg-[#FFF7ED] dark:bg-[#231A10] text-[#111827] dark:text-[#F3F4F6] p-4"
      >
        <p className="font-bold text-sm uppercase tracking-wider text-[#9A3412] dark:text-[#FFB36B]">
          Privacy Warning
        </p>
        <p className="mt-1 text-sm sm:text-base">
          Do <strong>NOT</strong> type Aadhaar numbers, bank account numbers, card numbers, PINs, or OTP details here. Your issue text is checked only inside your browser and is <strong>not saved or sent anywhere</strong>.
        </p>
      </div>

      {/* Issue Input Form */}
      <section className="bg-white dark:bg-[#161D28] border border-[#C9CDD4] dark:border-[#2E3A4B] p-6 space-y-4">
        <form onSubmit={handleFindRoute} className="space-y-4">
          <div>
            <label
              htmlFor="grievance-input"
              className="block text-base font-bold text-[#111827] dark:text-[#F3F4F6] mb-1"
            >
              Describe your issue (English / हिंदी / मराठी)
            </label>
            <textarea
              id="grievance-input"
              rows={3}
              autoComplete="off"
              value={issueText}
              onChange={(e) => setIssueText(e.target.value)}
              placeholder="Example: UPI fraud / ration card delay / खराब सामान रिफंड / पाण्याची तक्रार / पासपोर्ट समस्या"
              className="w-full p-3 text-base border border-[#6B7280] dark:border-[#64748B] bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6] placeholder-[#6B7280] focus:border-[#0B3D91] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="px-6 py-3 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-bold text-base border border-[#0B3D91] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] cursor-pointer"
            >
              Find Official Route
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-5 py-3 bg-white dark:bg-[#0F141C] hover:bg-[#E5E7EB] dark:hover:bg-[#1F2937] text-[#111827] dark:text-[#F3F4F6] font-bold text-base border border-[#111827] dark:border-[#CBD5E1] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] cursor-pointer"
            >
              Clear Text
            </button>
          </div>
        </form>

        {ambiguousMessage && (
          <div className="border border-[#D96B00] bg-[#FFF7ED] dark:bg-[#231A10] p-4 space-y-3">
            <p className="font-bold text-[#111827] dark:text-[#F3F4F6]">
              {ambiguousMessage}
            </p>
            {ambiguousCandidates.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {ambiguousCandidates.map((cand) => (
                  <button
                    key={cand.id}
                    type="button"
                    onClick={() => handlePickCategory(cand.id)}
                    className="px-4 py-2 bg-[#0B3D91] hover:bg-[#082D6B] text-white text-sm font-bold border border-[#0B3D91] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] cursor-pointer"
                  >
                    {cand.category}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Category Picker Grid */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
          Or choose a category directly
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {GRIEVANCE_ROUTES.map((route) => {
            const isSelected = selectedRoute?.id === route.id;
            return (
              <button
                key={route.id}
                type="button"
                onClick={() => handlePickCategory(route.id)}
                className={`text-left p-4 border cursor-pointer focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00] ${
                  isSelected
                    ? "bg-[#0B3D91] text-white border-[#0B3D91]"
                    : "bg-white dark:bg-[#161D28] text-[#111827] dark:text-[#F3F4F6] border-[#C9CDD4] dark:border-[#2E3A4B] hover:border-[#0B3D91] dark:hover:border-[#7AB0FF]"
                }`}
              >
                <span className="block font-bold text-base">
                  {route.labels.English}
                </span>
                <span
                  className={`block text-xs mt-1 ${
                    isSelected
                      ? "text-[#E5E7EB]"
                      : "text-[#4B5563] dark:text-[#CBD5E1]"
                  }`}
                >
                  {route.labels.Hindi} / {route.labels.Marathi}
                </span>
                {route.helpline && (
                  <span
                    className={`inline-block mt-2 text-xs font-bold px-2 py-0.5 border ${
                      isSelected
                        ? "bg-[#D96B00] text-white border-[#D96B00]"
                        : "bg-[#F7F7F5] dark:bg-[#0F141C] text-[#111827] dark:text-[#F3F4F6] border-[#C9CDD4] dark:border-[#2E3A4B]"
                    }`}
                  >
                    Helpline: {route.helpline}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Route Result */}
      {selectedRoute && (
        <section
          aria-live="polite"
          className="bg-white dark:bg-[#161D28] border border-[#0B3D91] dark:border-[#7AB0FF] border-t-4 p-6 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 border-b border-[#C9CDD4] dark:border-[#2E3A4B] pb-4">
            <div>
              <span className="inline-block bg-[#D96B00] text-white text-xs font-bold uppercase tracking-wider px-2 py-0.5 mb-2">
                {selectedRoute.category}
              </span>
              <h2 className="text-2xl font-extrabold text-[#111827] dark:text-[#F3F4F6]">
                Where to complain
              </h2>
              <p className="mt-1 text-base text-[#111827] dark:text-[#E5E7EB]">
                {selectedRoute.where_to_complain}
              </p>
            </div>

            <div className="flex flex-col gap-2 shrink-0">
              {selectedRoute.official_url && (
                <a
                  href={selectedRoute.official_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3 bg-[#0B3D91] hover:bg-[#082D6B] text-white font-bold text-sm text-center border border-[#0B3D91] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#D96B00]"
                >
                  Open Official Portal ↗
                </a>
              )}
              {selectedRoute.helpline && (
                <a
                  href={`tel:${selectedRoute.helpline}`}
                  className="px-5 py-3 bg-[#D96B00] hover:bg-[#B85A00] text-white font-bold text-sm text-center border border-[#D96B00] focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#0B3D91]"
                >
                  Call Helpline: {selectedRoute.helpline}
                </a>
              )}
            </div>
          </div>

          {/* Office Address — rendered ONLY if present with source_url and last_verified */}
          {selectedRoute.office_address &&
            selectedRoute.office_address.address &&
            selectedRoute.office_address.source_url &&
            selectedRoute.office_address.last_verified && (
              <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] bg-[#F7F7F5] dark:bg-[#0F141C] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#374151] dark:text-[#CBD5E1]">
                  Office Address
                </h3>
                <p className="mt-1 font-bold text-[#111827] dark:text-[#F3F4F6]">
                  {selectedRoute.office_address.label}
                </p>
                <p className="text-sm text-[#111827] dark:text-[#E5E7EB]">
                  {selectedRoute.office_address.address}
                </p>
                <p className="mt-2 text-xs text-[#4B5563] dark:text-[#CBD5E1]">
                  Source:{" "}
                  <a
                    href={selectedRoute.office_address.source_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#0B3D91] dark:text-[#7AB0FF]"
                  >
                    {selectedRoute.office_address.source_url}
                  </a>{" "}
                  | Last verified: {selectedRoute.office_address.last_verified}
                </p>
              </div>
            )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Documents */}
            <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] p-4 bg-[#F7F7F5] dark:bg-[#0F141C]">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] mb-3">
                Documents to keep ready
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-[#111827] dark:text-[#E5E7EB]">
                {selectedRoute.documents.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="font-bold text-[#D96B00] shrink-0">■</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Steps */}
            <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] p-4 bg-[#F7F7F5] dark:bg-[#0F141C]">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#0B3D91] dark:text-[#7AB0FF] mb-3">
                Steps to follow
              </h3>
              <ol className="space-y-2 text-sm sm:text-base text-[#111827] dark:text-[#E5E7EB] list-decimal list-inside">
                {selectedRoute.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          </div>

          {/* If Unresolved */}
          <div className="border border-[#C9CDD4] dark:border-[#2E3A4B] border-l-4 border-l-[#0B3D91] dark:border-l-[#7AB0FF] p-4">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#111827] dark:text-[#F3F4F6] mb-2">
              What to do if unresolved
            </h3>
            <ul className="space-y-1.5 text-sm sm:text-base text-[#374151] dark:text-[#CBD5E1]">
              {selectedRoute.if_unresolved.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-bold text-[#0B3D91] dark:text-[#7AB0FF] shrink-0">
                    →
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Source & verification meta */}
          <div className="text-xs text-[#4B5563] dark:text-[#CBD5E1] border-t border-[#C9CDD4] dark:border-[#2E3A4B] pt-3 flex flex-wrap justify-between gap-2">
            <span>
              {selectedRoute.official_url ? (
                <>
                  Official link:{" "}
                  <a
                    href={selectedRoute.official_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#0B3D91] dark:text-[#7AB0FF] font-semibold"
                  >
                    {selectedRoute.official_url}
                  </a>
                </>
              ) : selectedRoute.helpline ? (
                <>Official emergency helpline: {selectedRoute.helpline}</>
              ) : (
                <>General routing guidance — pick a verified category above.</>
              )}
            </span>
            <span>Last verified: {selectedRoute.last_verified}</span>
          </div>
        </section>
      )}
    </main>
  );
}
