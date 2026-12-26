import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Home, DollarSign, Phone } from "lucide-react";
import type { Metadata } from "next";
import { withPageHeroMetadata } from "@/lib/image-seo";
import { hyperlocalMeta } from "@/lib/hyperlocal-content";
import { agentInfo } from "@/lib/site-config";
import {
  cityCondoNov2026,
  downtownCondoZips,
  formatUsd,
  LAST_UPDATED,
  mortgageRate,
  valleyNov2026,
} from "@/lib/market-data";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = withPageHeroMetadata("/market-report", {
  title: hyperlocalMeta.marketReport.title,
  description: hyperlocalMeta.marketReport.description,
  keywords: [
    "midtown Las Vegas condo market",
    "downtown Las Vegas condo prices 2026",
    "midtown vegas condo inventory",
    "Las Vegas high rise market report",
  ],
});

const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Downtown Las Vegas Condo Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: agentInfo.name,
    worksFor: agentInfo.brokerage,
  },
  datePublished: "2026-12-26",
  about: {
    "@type": "Place",
    name: "Midtown Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <PageHero
        imageKey="marketReport"
        pagePath="/market-report"
        badge="Market Intelligence"
        title="Midtown Las Vegas Condo Market Report"
      >
        <p className="text-xl md:text-2xl text-white/85 mb-8 max-w-3xl mx-auto">November 2026 figures for downtown Las Vegas condos, with sources, from <strong>Dr. Jan Duffy, REALTOR®</strong></p>
      </PageHero>
      <main className="pb-16">
        <div className="container mx-auto px-4">

          {/* City of Las Vegas condo snapshot */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-2 text-center">
              City of Las Vegas Condos & Townhomes, November 2026
            </h2>
            <p className="text-center text-slate-400 text-sm mb-8">
              Source: {cityCondoNov2026.source}, {cityCondoNov2026.period}
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {[
                {
                  value: cityCondoNov2026.medianPriceFormatted,
                  label: "Median sale price",
                  sub: `${cityCondoNov2026.changeYoY} from ${cityCondoNov2026.yearAgoMedianFormatted}`,
                },
                { value: String(cityCondoNov2026.sold), label: "Condos & townhomes sold", sub: "" },
                {
                  value: String(cityCondoNov2026.medianDays),
                  label: "Days on market",
                  sub: "",
                },
                {
                  value: cityCondoNov2026.activeListings.toLocaleString(),
                  label: "For sale at month end",
                  sub: `$${cityCondoNov2026.pricePerSqFt} per sq ft sold`,
                },
              ].map(({ value, label, sub }) => (
                <div key={label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{value}</div>
                  <div className="text-slate-300 text-sm">{label}</div>
                  {sub && <div className="mt-1 text-slate-400 text-xs">{sub}</div>}
                </div>
              ))}
            </div>
          </section>

          {/* Downtown ZIP codes */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Downtown ZIP Codes, {downtownCondoZips.period}
            </h2>
            <p className="text-center text-slate-600 mb-8 max-w-3xl mx-auto">
              Condos and townhomes only. Each downtown ZIP code has a handful of condo sales a
              month, so a single month&apos;s median jumps around. These are 12-month totals:
              average sale price is total sales volume divided by homes sold.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-slate-200">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3 text-left">Area</th>
                    <th className="p-3 text-right">Sold</th>
                    <th className="p-3 text-right">Average sale</th>
                    <th className="p-3 text-right">Avg. days on market</th>
                    <th className="p-3 text-right">$ / sq ft</th>
                    <th className="p-3 text-right">For sale, Nov 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {downtownCondoZips.rows.map((r) => (
                    <tr key={r.zip} className="border-t border-slate-200">
                      <td className="p-3">
                        <div className="font-semibold text-slate-900">{r.label}</div>
                        <div className="text-xs text-slate-500">{r.note}</div>
                      </td>
                      <td className="p-3 text-right">{r.sold}</td>
                      <td className="p-3 text-right">{formatUsd(r.averagePrice)}</td>
                      <td className="p-3 text-right">{r.averageDays}</td>
                      <td className="p-3 text-right">${r.pricePerSqFt}</td>
                      <td className="p-3 text-right">{r.activeNov}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-3">
              Source: {downtownCondoZips.source}, {downtownCondoZips.period}. ZIP 89104 had no
              condo sales from September through November 2026.
            </p>
          </section>

          {/* Valley context */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              The Whole Las Vegas Valley, November 2026
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Condos & townhomes</h3>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>• Median price {valleyNov2026.condoMedian}, {valleyNov2026.condoChange}</li>
                  <li>
                    • {valleyNov2026.condosWithoutOffers} on the market without offers (
                    {valleyNov2026.condosWithoutOffersChange})
                  </li>
                  <li>• {valleyNov2026.condosSoldWithin60Days} sold within 60 days</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-3">Single-family homes</h3>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>
                    • Median price {valleyNov2026.singleFamilyMedian},{" "}
                    {valleyNov2026.singleFamilyChange}
                  </li>
                  <li>• {valleyNov2026.singleFamilySold} sold; {valleyNov2026.singleFamilyWithoutOffers} without offers</li>
                  <li>• Supply: {valleyNov2026.monthsSupply}</li>
                  <li>• {valleyNov2026.homesSoldWithin60Days} sold within 60 days; {valleyNov2026.cashShare} paid cash</li>
                </ul>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-3 text-center">{valleyNov2026.label}</p>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Expert Market Analysis
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-6">
                "The Las Vegas market remains strong heading into 2026. We're seeing continued
                demand from California relocators and remote workers, but the days of 20 offers on
                every listing are behind us. Buyers finally have some negotiating power, while
                sellers are still achieving solid appreciation. It's a balanced market that rewards
                proper pricing and preparation."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• {cityCondoNov2026.activeListings} condos and townhomes were for sale in the City of Las Vegas at the end of November 2026</li>
                  <li>• Valley-wide, {valleyNov2026.condosWithoutOffers} condos had no offers, {valleyNov2026.condosWithoutOffersChange} from a year earlier</li>
                  <li>• The 30-year fixed rate averaged {mortgageRate.thirtyYear} the {mortgageRate.week} ({mortgageRate.yearAgo} a year ago; Freddie Mac)</li>
                  <li>• Ask for the HOA resale package early: dues, budget and rental rules</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• The city condo median was {cityCondoNov2026.medianPriceFormatted} in November 2026, {cityCondoNov2026.changeYoY} from a year earlier</li>
                  <li>• The valley condo median fell 13.3% over the same year (Las Vegas REALTORS®), so price against your own building&apos;s sales</li>
                  <li>• In ZIP 89101, condos took 75 days on average to sell over the past 12 months</li>
                  <li>• Valley-wide, {valleyNov2026.condosSoldWithin60Days} of condos sold within 60 days</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What are downtown condos selling for?",
                  a: "From December 2025 through November 2026, condos and townhomes sold for an average of about $346,100 in ZIP 89101, $272,100 in 89106, $243,700 in 89102 and $180,000 in 89104 (Rechat market data). Across the City of Las Vegas, the November 2026 condo median was $290,000.",
                },
                {
                  q: "Is it a buyer's or seller's market?",
                  a: "Las Vegas REALTORS® reported nearly 7 months of single-family supply in November 2026, up from 5 a year earlier, and 2,779 condos without offers, up 6.4%. More supply generally gives buyers more room to negotiate. Downtown buildings differ, so compare recent sales in the building itself.",
                },
                {
                  q: "What are mortgage rates doing?",
                  a: "Freddie Mac's survey put the 30-year fixed rate at an average of 7.21% the week of December 24, 2026, up from 7.15% the week before and 6.18% a year earlier. Your own rate depends on your loan and credit, so get a quote from a lender. Some condo buildings need lender approval for certain loan types, which is worth checking early.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific neighborhood or situation? Dr.
              Jan Duffy provides free market consultations.
            </p>
            <a
              href="tel:+17025001980"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1980
            </a>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: {LAST_UPDATED}</div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
