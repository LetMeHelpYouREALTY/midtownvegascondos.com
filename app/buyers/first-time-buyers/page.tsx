import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import {
  Phone,
  Home as HomeIcon,
  DollarSign,
  Key,
  CheckCircle,
  Calendar,
  FileText,
  Users,
  TrendingUp,
  Building,
  Shield,
  HelpCircle,
} from "lucide-react";
import type { Metadata } from "next";
import { withPageHeroMetadata } from "@/lib/image-seo";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = withPageHeroMetadata("/buyers/first-time-buyers", {
  title: "First-Time Home Buyers Las Vegas",
  description:
    "First-time buyer in Las Vegas? Down payment assistance, builder incentives, and expert guidance from Dr. Jan Duffy. Call (702) 500-1980.",
  keywords: [
    "first time home buyer Las Vegas",
    "first time buyer Nevada",
    "down payment assistance Las Vegas",
    "FHA loans Las Vegas",
    "VA loans Las Vegas",
    "Berkshire Hathaway HomeServices first time buyer",
  ],
});

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much down payment do I need for my first home in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Down payment requirements vary by loan type: FHA loans require 3.5% down, conventional loans can be as low as 3%, VA loans require 0% down for eligible veterans, and Nevada down payment assistance programs may help qualified buyers (income limits apply).",
      },
    },
    {
      "@type": "Question",
      name: "What is the FHA loan limit in Las Vegas for 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 2026 FHA loan limit for Clark County is $541,287. With 3.5% down, that covers a purchase price of up to about $560,900. For a condo, the building also needs to meet FHA's condo rules, so check before you write an offer.",
      },
    },
    {
      "@type": "Question",
      name: "What neighborhoods are best for first-time buyers in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a first condo, downtown ZIP codes differ a lot in price: from December 2025 through November 2026, condos and townhomes averaged about $346,100 in 89101, $243,700 in 89102 and $180,000 in 89104 (Rechat market data). Check that the building is approved for your loan type, especially FHA or VA.",
      },
    },
    {
      "@type": "Question",
      name: "Are there builder incentives for first-time buyers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often. Builders commonly offer closing cost credits, rate buydowns and design center credits. The amounts change month to month, so get the current offer in writing.",
      },
    },
  ],
};

export default function FirstTimeBuyersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <PageHero
        imageKey="buyersFirstTime"
        pagePath="/buyers/first-time-buyers"
        title="Your First Home in Las Vegas Starts Here"
        subtitle="Down payment assistance. Builder incentives. Expert guidance every step of the way."
      >
        <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Key className="h-4 w-4 mr-2" />
              Down Payment Assistance Available
            </div>
            
            
            <a
              href="tel:+17025001980"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Let's Make Homeownership Happen → (702) 500-1980
            </a>
      </PageHero>
      <main className="pb-16">
        <div className="container mx-auto px-4">

          {/* Financing Options */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer Financing Options
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-blue-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-blue-600">3.5%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">FHA Loans</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Only 3.5% down with credit scores as low as 580
                </p>
                <div className="text-xs text-slate-500">
                  2026 Clark County limit: $541,287
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-green-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-green-600">0%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">VA Loans</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Zero down payment for eligible veterans & military
                </p>
                <div className="text-xs text-slate-500">
                  No PMI required
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-purple-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-purple-600">3%</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Conventional</h3>
                <p className="text-sm text-slate-600 mb-3">
                  As low as 3% down for some programs
                </p>
                <div className="text-xs text-slate-500">
                  PMI removable at 20%
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                <div className="bg-amber-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="h-8 w-8 text-amber-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Down Payment Help</h3>
                <p className="text-sm text-slate-600 mb-3">
                  Nevada programs can help with down payment and closing costs
                </p>
                <div className="text-xs text-slate-500">
                  Income limits apply
                </div>
              </div>
            </div>
          </section>

          {/* Top Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Best Neighborhoods for First-Time Buyers
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">North Las Vegas</h3>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs font-semibold">Best Value</span>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  North of downtown, with new construction, shopping and I-15 access. A separate
                  city with its own services.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    New construction options
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    FHA-friendly pricing
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    I-15 and I-215 access
                  </li>
                </ul>
                <Link
                  href="/neighborhoods"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore North Las Vegas →
                </Link>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">Mountains Edge</h3>
                  <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs font-semibold">Great Parks</span>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Southwest Las Vegas next to Exploration Peak Park, with mountain views and
                  easy freeway access.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Exploration Peak Park
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Mountain views
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Parks nearby
                  </li>
                </ul>
                <Link
                  href="/neighborhoods"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore Mountains Edge →
                </Link>
              </div>

              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-900">Centennial Hills</h3>
                  <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-semibold">Northwest</span>
                </div>
                <p className="text-slate-600 text-sm mb-4">
                  Northwest Las Vegas near Centennial Hills Hospital, with parks and US-95 access.
                  Check school zoning for any address with CCSD.
                </p>
                <ul className="text-sm space-y-1 text-slate-700">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Parks and trails
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Near outdoor recreation
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                    Medical facilities nearby
                  </li>
                </ul>
                <Link
                  href="/neighborhoods"
                  className="block mt-4 text-blue-600 font-semibold hover:text-blue-700 text-sm"
                >
                  Explore Centennial Hills →
                </Link>
              </div>
            </div>
          </section>

          {/* Builder Incentives */}
          <section className="mb-16 bg-green-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Building className="h-8 w-8 mr-3" />
              <h2 className="text-3xl font-bold">New Construction Incentives</h2>
            </div>
            <p className="text-center text-green-100 mb-8 max-w-2xl mx-auto">
              Builders often offer incentives that can lower your cash to close. Amounts change month
              to month, so ask for the current offer in writing:
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-green-100 text-xl font-bold">Closing Cost Credits</div>
                <p className="text-sm text-green-200 mt-2">
                  Thousands toward your closing costs
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-green-100 text-xl font-bold">Rate Buydowns</div>
                <p className="text-sm text-green-200 mt-2">
                  Compare with Freddie Mac&apos;s 7.21% 30-year average (week of Dec 24, 2026)
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 text-center">
                <div className="text-green-100 text-xl font-bold">Upgrade Credits</div>
                <p className="text-sm text-green-200 mt-2">
                  Design center credits included
                </p>
              </div>
            </div>
            <div className="text-center">
              <Link
                href="/new-construction"
                className="inline-flex items-center bg-white text-green-600 px-6 py-3 rounded-md font-bold hover:bg-green-50 transition-colors"
              >
                View Builder Incentives →
              </Link>
            </div>
          </section>

          {/* Rent vs Buy */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Rent vs. Buy in Las Vegas
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-red-50 border border-red-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-red-900 mb-4 flex items-center">
                  <HomeIcon className="h-5 w-5 mr-2" />
                  Renting
                </h3>
                <ul className="space-y-2 text-red-800">
                  <li>• No equity building</li>
                  <li>• Rent can go up at each renewal</li>
                  <li>• No repair bills or HOA dues of your own</li>
                  <li>• Easier to move</li>
                </ul>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-green-900 mb-4 flex items-center">
                  <Key className="h-5 w-5 mr-2" />
                  Buying: about $1,900/month*
                </h3>
                <ul className="space-y-2 text-green-800">
                  <li>• Principal and interest stay fixed on a fixed-rate loan</li>
                  <li>• About $15,800 of the loan paid down in 5 years*</li>
                  <li>• HOA dues, property tax, insurance and FHA mortgage insurance come on top</li>
                  <li>• Freedom to update your unit within HOA rules</li>
                </ul>
                <p className="text-xs text-green-600 mt-3">
                  *Example: $290,000 condo (City of Las Vegas condo median, Nov 2026, Rechat market
                  data), 3.5% down, 30-year fixed at 7.21% (Freddie Mac average, week of Dec 24, 2026).
                  Example rate, not a current quote. Principal and interest only.
                </p>
              </div>
            </div>
          </section>

          {/* Timeline */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer Timeline
            </h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">Get Pre-Approved (1-3 days)</h3>
                  <p className="text-slate-600">
                    We connect you with trusted lenders who specialize in first-time buyers. Know exactly
                    what you can afford before you start looking.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">Find Your Home (2-8 weeks)</h3>
                  <p className="text-slate-600">
                    Dr. Jan shows you homes that fit your budget and wishlist. She'll explain what to look
                    for and help you avoid common first-time buyer mistakes.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">Make an Offer & Negotiate (1-5 days)</h3>
                  <p className="text-slate-600">
                    We craft a competitive offer and negotiate on your behalf. Dr. Jan's experience means
                    you don't overpay and get favorable terms.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">Inspections & Due Diligence (10-14 days)</h3>
                  <p className="text-slate-600">
                    Professional inspections ensure you know exactly what you're buying. We negotiate
                    repairs or credits if issues are found.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-green-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  5
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-6 flex-grow">
                  <h3 className="font-bold text-slate-900 mb-2">Close & Get Your Keys (30-45 days total)</h3>
                  <p className="text-slate-600">
                    Sign the final paperwork, get your keys, and celebrate! You're officially a homeowner.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              First-Time Buyer FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  How much down payment do I need?
                </h3>
                <p className="text-slate-600">
                  Down payment requirements vary: FHA loans require 3.5%, conventional can be as low as
                  3%, VA loans require 0% for eligible veterans. Nevada assistance programs may help
                  qualified buyers (income limits apply).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  What credit score do I need?
                </h3>
                <p className="text-slate-600">
                  FHA loans accept scores as low as 580 (3.5% down) or 500 (10% down). Conventional loans
                  typically require 620+. Better scores mean better rates. Dr. Jan can connect you with
                  lenders who work with all credit situations.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Do I pay for Dr. Jan's services as a buyer?
                </h3>
                <p className="text-slate-600">
                  No! Buyer's agent services are typically free to buyers—the seller pays the commission.
                  You get full professional representation at no
                  cost to you.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Should I buy new construction or resale?
                </h3>
                <p className="text-slate-600">
                  Both have advantages. New construction offers modern features, warranties, and current
                  builder incentives. Resales may have established landscaping and lower HOA dues.
                  Dr. Jan helps you weigh options based on your specific situation.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Buying your first home is exciting AND overwhelming. My job is to make it less
                overwhelming. I walk first-time buyers through every step, explain everything in
                plain English, and make sure you're confident in your decision. As a REALTOR® licensed since 2008 · 35 years in Las Vegas, I have resources and
                connections that independent agents simply don't have."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR®
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Stop Renting?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Let's talk about your options. Dr. Jan Duffy will help you understand what you can
              afford and create a plan to make homeownership happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001980"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-1980
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Free Consultation
              </Link>
            </div>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
