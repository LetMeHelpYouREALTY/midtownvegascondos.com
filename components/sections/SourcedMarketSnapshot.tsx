import Link from "next/link";
import { cityCondoNov2026, downtownCondoZips, formatUsd, valleyNov2026 } from "@/lib/market-data";

interface SourcedMarketSnapshotProps {
  title?: string;
  className?: string;
}

/**
 * Dated, sourced market figures for downtown Las Vegas condos.
 * Replaces the old undated "market statistics" blocks.
 */
export default function SourcedMarketSnapshot({
  title = "Condo Market Snapshot, November 2026",
  className = "",
}: SourcedMarketSnapshotProps) {
  const zip89101 = downtownCondoZips.rows.find((r) => r.zip === "89101");
  const items = [
    {
      value: cityCondoNov2026.medianPriceFormatted,
      label: `City of Las Vegas condo median, ${cityCondoNov2026.period}`,
      note: `${cityCondoNov2026.changeYoY} from a year earlier · ${cityCondoNov2026.source}`,
    },
    {
      value: String(cityCondoNov2026.activeListings),
      label: "City of Las Vegas condos for sale, end of November 2026",
      note: cityCondoNov2026.source,
    },
    {
      value: zip89101 ? formatUsd(zip89101.averagePrice) : "",
      label: "ZIP 89101 average condo sale, Dec 2025–Nov 2026",
      note: zip89101 ? `${zip89101.sold} sales · ${downtownCondoZips.source}` : "",
    },
    {
      value: valleyNov2026.condoMedian,
      label: "Las Vegas Valley condo median, November 2026",
      note: `${valleyNov2026.condoChange} · Las Vegas REALTORS®`,
    },
  ];

  return (
    <section
      className={`mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto ${className}`}
    >
      <h2 className="text-2xl font-bold mb-8 text-center">{title}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.label} className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">{item.value}</div>
            <div className="text-slate-200 text-sm">{item.label}</div>
            <div className="text-slate-400 text-xs mt-1">{item.note}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-slate-400 text-xs mt-6">
        Downtown ZIP-by-ZIP figures are on the{" "}
        <Link href="/market-report" className="underline hover:text-white">
          market report
        </Link>
        .
      </p>
    </section>
  );
}
