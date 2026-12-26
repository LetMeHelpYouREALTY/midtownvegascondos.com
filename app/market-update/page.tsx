import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  TrendingUp,
  Home as HomeIcon,
  Calendar,
  DollarSign,
  Clock,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import { withPageHeroMetadata } from "@/lib/image-seo";
import PageHero from "@/components/sections/PageHero";
import {
  cityCondoNov2026,
  downtownCondoZips,
  formatUsd,
  LAST_UPDATED,
  mortgageRate,
  valleyNov2026,
} from "@/lib/market-data";

export const metadata: Metadata = withPageHeroMetadata("/market-update", {
  title: "Downtown Las Vegas Condo Market Update | November 2026",
  description:
    "November 2026 market update for downtown Las Vegas condos: Las Vegas REALTORS® valley figures, Rechat ZIP-code sales and the latest mortgage rate. Call (702) 500-1980.",
  keywords: [
    "Berkshire Hathaway HomeServices Las Vegas market update",
    "Las Vegas real estate market",
    "Las Vegas housing market 2026",
    "Henderson real estate market",
    "Las Vegas home prices",
  ],
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Downtown Las Vegas Condo Market Update - November 2026",
  description:
    "November 2026 Las Vegas Valley and downtown Las Vegas condo figures with sources: Las Vegas REALTORS®, Rechat market data and Freddie Mac.",
  datePublished: "2026-12-26",
  dateModified: "2026-12-26",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
    worksFor: {
      "@type": "RealEstateAgent",
      name: "Berkshire Hathaway HomeServices Nevada Properties",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "Berkshire Hathaway HomeServices Nevada Properties",
    url: "https://heyberkshire.com",
  },
};

export default function MarketUpdatePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <PageHero
        imageKey="marketUpdate"
        pagePath="/market-update"
        title="Las Vegas Market Update"
      >
        <p className="text-xl md:text-2xl text-white/85 mb-8 max-w-3xl mx-auto">What the November 2026 numbers say about downtown condos, from <strong>Dr. Jan Duffy, REALTOR®</strong></p>
        <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Calendar className="h-4 w-4 mr-2" />
              November 2026 figures · updated {LAST_UPDATED}
            </div>
            
            
            <div className="flex items-center justify-center mt-6 text-white/80 text-sm">
              <span>By Dr. Jan Duffy, REALTOR®</span>
            </div>
      </PageHero>
      <main className="pb-16">
        <div className="container mx-auto px-4">

          {/* Key Statistics */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2 text-center">
              5 Numbers for November 2026
            </h2>
            <p className="text-center text-slate-500 text-sm mb-8">Each figure shows its source.</p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                {
                  icon: DollarSign,
                  value: valleyNov2026.condoMedian,
                  label: "Valley condo median",
                  note: `${valleyNov2026.condoChange} · Las Vegas REALTORS®`,
                },
                {
                  icon: HomeIcon,
                  value: valleyNov2026.condosWithoutOffers,
                  label: "Valley condos without offers",
                  note: `${valleyNov2026.condosWithoutOffersChange} · Las Vegas REALTORS®`,
                },
                {
                  icon: Clock,
                  value: valleyNov2026.condosSoldWithin60Days,
                  label: "Valley condos sold within 60 days",
                  note: "Las Vegas REALTORS®",
                },
                {
                  icon: BarChart3,
                  value: cityCondoNov2026.medianPriceFormatted,
                  label: "City of Las Vegas condo median",
                  note: `${cityCondoNov2026.changeYoY} · Rechat market data`,
                },
                {
                  icon: TrendingUp,
                  value: mortgageRate.thirtyYear,
                  label: "30-year fixed rate",
                  note: `Freddie Mac, ${mortgageRate.week}`,
                },
              ].map(({ icon: Icon, value, label, note }) => (
                <div key={label} className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                  <div className="flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-blue-600" aria-hidden />
                  </div>
                  <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
                  <div className="text-sm text-slate-600">{label}</div>
                  <div className="text-xs text-slate-500 mt-2">{note}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-6 max-w-3xl mx-auto">
              Single-family homes, same month: median {valleyNov2026.singleFamilyMedian} (
              {valleyNov2026.singleFamilyChange}), {valleyNov2026.singleFamilySold} sold, supply of{" "}
              {valleyNov2026.monthsSupply}, {valleyNov2026.cashShare} cash. {valleyNov2026.label}.
            </p>
          </section>

          <p className="max-w-4xl mx-auto mb-4 text-sm text-slate-500">
            The commentary below is from January 2026. The figures in it are from that time and are
            not current; the November 2026 figures are above.
          </p>
          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Dr. Jan Duffy's Expert Analysis</h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <div className="prose prose-lg max-w-none text-slate-700">
                <p>
                  "This week's data tells an important story: <strong>the Las Vegas market is
                  finding its balance</strong>. We're seeing modest price appreciation (+1.2%),
                  healthy sales volume (+8.3%), and tightening inventory (-2.1%)—classic signs
                  of a market favoring sellers without pricing out buyers.
                </p>
                <p>
                  The drop in average days on market from 28 to 26 days signals increasing buyer
                  urgency. Combined with the list-to-sale ratio climbing to 98.2%, sellers are
                  achieving near-asking prices consistently. This is notably different from the
                  pandemic frenzy when homes routinely sold above asking—today's market rewards
                  realistic pricing while still delivering strong results.
                </p>
                <p>
                  What I'm watching closely: <strong>new listing activity</strong>. If inventory
                  continues declining while sales remain strong, we could see more competitive
                  conditions by spring. Buyers
                  should be prepared to move quickly on desirable properties, while sellers should
                  consider listing before the traditional spring rush creates more competition."
                </p>
              </div>
              <div className="mt-6 flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  JD
                </div>
                <div>
                  <div className="font-bold text-slate-900">Dr. Jan Duffy</div>
                  <div className="text-slate-500 text-sm">
                    REALTOR®
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What This Means */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              What This Means for You
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* For Buyers */}
              <div className="bg-white border-2 border-green-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <HomeIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Buyers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Get pre-approved early.</strong> Ask your lender whether the building
                      you like is approved for your loan type; some condo buildings are not.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Use the extra supply.</strong> Valley-wide, {valleyNov2026.condosWithoutOffers} condos had
                      no offers in November 2026, {valleyNov2026.condosWithoutOffersChange} from a year earlier (Las Vegas REALTORS®).
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Budget for the rate.</strong> The 30-year fixed averaged {mortgageRate.thirtyYear} the{" "}
                      {mortgageRate.week}, up from {mortgageRate.yearAgo} a year earlier (Freddie Mac).
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Work with an expert.</strong> An experienced local agent
                      can identify properties before they hit the market and negotiate effectively.
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Sellers */}
              <div className="bg-white border-2 border-blue-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Sellers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Price strategically.</strong> Homes priced at market value are selling
                      quickly at near-asking prices. Overpricing will cost you time and money.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>List before the spring rush.</strong> Less competition now means more
                      buyer attention on your property. Spring brings more listings competing for buyers.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Presentation matters.</strong> With multiple options available, buyers
                      are selective. Professional photos and staging deliver measurable ROI.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Leverage expert marketing.</strong> Professional
                      marketing reaches qualified buyers locally, nationally, and internationally.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Downtown by ZIP */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Downtown Condos by ZIP Code</h2>
            <p className="text-slate-600 text-sm mb-6">
              Condos and townhomes, {downtownCondoZips.period}, 12-month totals. Source:{" "}
              {downtownCondoZips.source}.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Area</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Average sale</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Homes sold</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Avg. days on market</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {downtownCondoZips.rows.map((r) => (
                    <tr key={r.zip}>
                      <td className="px-6 py-4 font-medium text-slate-900">{r.label}</td>
                      <td className="px-6 py-4 text-right">{formatUsd(r.averagePrice)}</td>
                      <td className="px-6 py-4 text-right">{r.sold}</td>
                      <td className="px-6 py-4 text-right">{r.averageDays} days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these trends mean for your specific situation?
              Contact Dr. Jan Duffy for a free consultation tailored to your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001980"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1980
              </a>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Get Free Home Valuation
              </Link>
            </div>
          </section>

          {/* Newsletter Signup */}
          <section className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Get Weekly Market Updates in Your Inbox
            </h3>
            <p className="text-slate-600 mb-6">
              Join 2,500+ Las Vegas homeowners and investors who receive Dr. Jan's weekly market
              analysis every Monday morning.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              No spam. Unsubscribe anytime. Your data is protected.
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-12">
          Last Updated: {LAST_UPDATED} | Sources: Las Vegas REALTORS® (November 2026), Rechat market data, Freddie Mac PMMS
        </div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
