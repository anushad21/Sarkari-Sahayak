import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[#111827] dark:bg-[#0B0F16] text-[#E5E7EB] border-t-2 border-[#D96B00] mt-12">
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#374151] pb-4">
          <div>
            <p className="text-base font-extrabold text-white">
              Sarkari Sahayak
            </p>
            <p className="text-sm font-bold text-[#FDBA74] mt-0.5">
              Not an official government website
            </p>
          </div>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-4 text-sm font-semibold"
          >
            <Link href="/" className="hover:underline text-white">
              Home
            </Link>
            <Link href="/schemes" className="hover:underline text-white">
              Find Schemes
            </Link>
            <Link href="/help" className="hover:underline text-white">
              Get Help
            </Link>
            <Link href="/updates" className="hover:underline text-white">
              Updates
            </Link>
          </nav>
        </div>

        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
          <strong>Disclaimer:</strong> Not an official government website. This is an independent informational tool to help Indian citizens discover welfare schemes, official grievance portals, and public updates. It does not provide legal or financial advice. Always verify eligibility, rules, and links directly on the official government portal (.gov.in) before applying or submitting a complaint.
        </p>
      </div>
    </footer>
  );
}
