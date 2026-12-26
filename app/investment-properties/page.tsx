import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { Phone, TrendingUp, DollarSign, Building, BarChart, CheckCircle, Calculator } from "lucide-react";
import type { Metadata } from "next";
import { withPageHeroMetadata } from "@/lib/image-seo";
import PageHero from "@/components/sections/PageHero";
import { cityCondoNov2026, downtownCondoZips, formatUsd, LAST_UPDATED, valleyNov2026 } from "@/lib/market-data";

export const metadata: Metadata = withPageHeroMetadata("/investment-properties", {
  title: "Las Vegas Investment Properties",
  description:
    "Downtown Las Vegas condo investing with Dr. Jan Duffy: dated sales by ZIP code, HOA rental rules, cash-flow math and 1031 exchanges. Call (702) 500-1980.",
  keywords: [
    "Las Vegas investment property",
    "Las Vegas rental property",
    "Henderson real estate investing",
    "Nevada investment homes",
    "1031 exchange Las Vegas",
    "cash flow properties Las Vegas",
  ],
});

export default function InvestmentPropertiesPage() {
  return (
    <>
      <Navbar />
      <PageHero
        imageKey="investmentProperties"
        pagePath="/investment-properties"
        badge="Dr. Jan Duffy, REALTOR®"
        title="Las Vegas Investment Properties"
      >
        <p className="text-xl md:text-2xl text-white/85 mb-8 max-w-3xl mx-auto">No state personal income tax, and downtown condo buildings with very different rental
              rules. Run the numbers on the building before you buy.</p>
      </PageHero>
      <main className="pb-16">
        <div className="container mx-auto px-4">

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Why Invest in Las Vegas?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">Keep more of your rental income</p>
              </div>
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">{cityCondoNov2026.medianPriceFormatted} City Condo Median</h3>
                <p className="text-slate-400 text-sm">November 2026, {cityCondoNov2026.changeYoY} from a year earlier (Rechat market data)</p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">More Choice for Buyers</h3>
                <p className="text-slate-400 text-sm">{valleyNov2026.condosWithoutOffers} valley condos without offers in November 2026, {valleyNov2026.condosWithoutOffersChange} (Las Vegas REALTORS®)</p>
              </div>
              <div className="text-center">
                <BarChart className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Rules Differ by Building</h3>
                <p className="text-slate-400 text-sm">Lease minimums and rental caps come from each HOA&apos;s CC&Rs</p>
              </div>
            </div>
          </section>

          {/* Downtown condo sales by ZIP */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">
              Downtown Condo Sales by ZIP Code
            </h2>
            <p className="text-center text-slate-600 mb-8">
              Condos and townhomes, {downtownCondoZips.period}. Source: {downtownCondoZips.source}.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Area</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Sold</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Average sale</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">$ / sq ft</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">For sale, Nov 2026</th>
                  </tr>
                </thead>
                <tbody>
                  {downtownCondoZips.rows.map((r, index) => (
                    <tr key={r.zip} className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}>
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-900">{r.label}</div>
                        <div className="text-xs text-slate-500">{r.note}</div>
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">{r.sold}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{formatUsd(r.averagePrice)}</td>
                      <td className="px-4 py-3 text-right text-slate-700">${r.pricePerSqFt}</td>
                      <td className="px-4 py-3 text-right text-slate-700">{r.activeNov}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              This site does not publish rents, cap rates or return forecasts: they depend on the
              unit, the HOA dues and the building&apos;s rental rules. Dr. Jan runs them for the
              specific unit you are considering.
            </p>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Las Vegas rental yields are among the best in the country right now. But you need
                to know which neighborhoods are appreciating and which have peaked. Not all zip
                codes perform equally—I help investors identify the properties with the best
                combination of cash flow and appreciation potential."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* Investment Services */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Property identification based on your criteria",
                "Cash flow and ROI analysis",
                "Neighborhood appreciation research",
                "Rental market comparisons",
                "1031 exchange coordination",
                "Property management referrals",
                "Multi-family opportunity sourcing",
                "Fix-and-flip opportunity identification",
                "Portfolio building strategy",
                "Out-of-state investor support",
              ].map((service) => (
                <div key={service} className="flex items-center bg-white p-4 rounded-lg border border-slate-200">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Investment Types */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Investment Strategies We Support
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Buy & Hold Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Long-term wealth building through rental income and appreciation. Ideal for
                  passive investors seeking steady cash flow.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Fix & Flip</h3>
                <p className="text-blue-200 text-sm">
                  Value-add opportunities for active investors. We identify underpriced properties
                  with renovation potential.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Short-Term Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Vacation rental opportunities in tourist-friendly areas. Higher yields with
                  active management.
                </p>
              </div>
            </div>
          </section>

          {/* Detailed Investment Analysis */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Understanding Las Vegas Investment Metrics
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700 mb-8">
              <p>
                Successful real estate investing requires understanding key metrics and how they apply
                to the Las Vegas market specifically. Dr. Jan Duffy provides detailed analysis on every
                property, helping you make data-driven decisions rather than emotional ones.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <Calculator className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Cap Rate (Capitalization Rate)</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Net operating income ÷ purchase price. For a condo, subtract HOA dues, property
                  tax, insurance, vacancy and management from the rent before you divide.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Arithmetic only (not market data):</strong> $15,000 net income ÷ $300,000 price = 5%
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <TrendingUp className="h-8 w-8 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Cash-on-Cash Return</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Annual cash flow after the mortgage payment ÷ the cash you put in (down payment
                  plus closing costs). Higher mortgage rates shrink it quickly.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Arithmetic only (not market data):</strong> $3,000 yearly cash flow ÷ $75,000 invested = 4%
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <BarChart className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Total Return</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Cash flow + change in value + loan paydown + tax benefits. Values can fall as well
                  as rise: the valley condo median was down 13.3% in November 2026 from a year
                  earlier (Las Vegas REALTORS®).
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Note:</strong> Tax benefits include depreciation, mortgage interest, and expense deductions
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <DollarSign className="h-8 w-8 text-amber-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Price-to-Rent Ratio</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Purchase price ÷ yearly rent. A lower ratio means rent covers more of the price.
                  Compare units in the same building rather than across the valley.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Arithmetic only (not market data):</strong> $300,000 ÷ $20,000 a year = 15
                </div>
              </div>
            </div>
          </section>

          {/* Downtown buildings: what to check */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Before You Buy a Downtown Condo to Rent
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Read the CC&Rs and rental rules</h3>
                <p className="text-slate-600">
                  Lease minimums, caps on the number of rented units and short-term rental bans are
                  set by each association. The HOA resale package (NRS 116.4109) includes the CC&Rs,
                  the budget and the current dues.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Check the reserve study</h3>
                <p className="text-slate-600">
                  Older towers and loft conversions can face large repairs. The resale package
                  includes a reserve study summary; ask about any planned special assessments.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Know what is being built nearby</h3>
                <p className="text-slate-600">
                  The City of Las Vegas lists new apartment projects in the Arts District (Gemma,
                  337 units; Myles, 311 units) and Symphony Park (Capella and Bria). New rentals
                  nearby compete with condo rentals for the same tenants.
                </p>
              </div>
            </div>
          </section>

          {/* 1031 Exchange Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              1031 Exchanges in Las Vegas
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <p className="text-slate-700 mb-6">
                A 1031 exchange lets you defer capital gains taxes by reinvesting proceeds from
                a sold investment property into a "like-kind" replacement property. Las Vegas is a
                common destination for 1031 exchanges because Nevada has no state personal income tax.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Key Deadlines</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>45 days:</strong> Identify replacement properties</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>180 days:</strong> Close on replacement property</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>Day 1:</strong> Begin with qualified intermediary</div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Why Las Vegas for 1031s?</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>No state income tax on rental income</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Condo, townhome and single-family options in one metro</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Replacement property can be anywhere in the U.S.</div>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                Dr. Jan works with qualified intermediaries and can help identify replacement properties
                within the 45-day window. A nationwide referral network is invaluable for
                clients exchanging into or out of Las Vegas.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property FAQs
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What returns can I expect from Las Vegas rental property?",
                  a: "It depends on the unit, the HOA dues and what the building allows, so this site does not publish typical returns. Dr. Jan runs cash flow, cap rate and price-to-rent figures for the specific unit you are considering, using recent sales and current dues.",
                },
                {
                  q: "Do you help out-of-state investors?",
                  a: "Yes! Many of Dr. Jan's investment clients are out-of-state buyers. She provides video tours, detailed market analysis, and coordinates with property managers so you can invest remotely with confidence.",
                },
                {
                  q: "Can you help with 1031 exchanges?",
                  a: "Absolutely. Dr. Jan works with qualified intermediaries and can help identify replacement properties within the 45-day identification window. A nationwide referral network is particularly valuable for exchanging into or out of Las Vegas.",
                },
                {
                  q: "What's the best area for investment properties?",
                  a: "It depends on your strategy and the building's rules. Downtown, prices differ a lot by ZIP code: from December 2025 through November 2026, condos averaged about $346,100 in 89101 and $180,000 in 89104 (Rechat market data). Dr. Jan compares buildings that allow the kind of rental you plan.",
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
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Invest in Las Vegas?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Get expert guidance on Las Vegas investment properties from Dr. Jan Duffy.
            </p>
            <a
              href="tel:+17025001980"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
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
