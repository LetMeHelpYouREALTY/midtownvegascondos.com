import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import Link from "next/link";
import { 
  Phone, 
  Plane, 
  MapPin, 
  Users, 
  CheckCircle, 
  Sun, 
  DollarSign, 
  Building,
  Home,
  School,
  ArrowRight,
  Car,
  Shield,
  Globe,
} from "lucide-react";
import type { Metadata } from "next";
import { withPageHeroMetadata } from "@/lib/image-seo";
import PageHero from "@/components/sections/PageHero";

export const metadata: Metadata = withPageHeroMetadata("/relocation", {
  title: "Relocating to Las Vegas",
  description:
    "Moving to Las Vegas? Dr. Jan Duffy provides comprehensive relocation services. Schools, neighborhoods, cost of living. Call (702) 500-1980.",
  keywords: [
    "relocating to Las Vegas",
    "moving to Las Vegas",
    "Las Vegas relocation services",
    "moving to Henderson Nevada",
    "California to Las Vegas",
    "Las Vegas relocation agent",
    "moving from California to Nevada",
    "Las Vegas real estate relocation",
  ],
});

const relocationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Las Vegas Relocation Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
    telephone: "+17025001980",
  },
  areaServed: "Las Vegas, Henderson, Summerlin, Clark County NV",
  serviceType: "Relocation Services",
};

const popularRelocationAreas = [
  {
    name: "Downtown & Arts District",
    best: "Condos, lofts, walkable streets",
    highlights: "Main Street shops, First Friday, The Smith Center, free city Downtown Loop shuttle",
  },
  {
    name: "Summerlin",
    best: "Detached homes, golf, trails",
    highlights: "Red Rock Canyon nearby, master-planned villages, community parks and trails",
  },
  {
    name: "Henderson",
    best: "Detached homes and townhomes",
    highlights: "Separate city with its own parks, Lake Las Vegas and Green Valley, I-215 access",
  },
  {
    name: "Green Valley",
    best: "Mature landscaping, golf",
    highlights: "Mature landscaping, championship golf, shopping and dining, Henderson location",
  },
  {
    name: "Skye Canyon",
    best: "Buyers who want more bedrooms",
    highlights: "Newest construction, mountain trail access, modern amenities, growing area",
  },
  {
    name: "Southern Highlands",
    best: "Luxury buyers, golfers",
    highlights: "Guard-gated sections, championship golf, mountain views, resort living",
  },
  {
    name: "Inspirada",
    best: "Newer homes, community pools",
    highlights: "Resort-style pools, extensive trails, new homes, Henderson convenience",
  },
];

const relocationServices = [
  "Personalized neighborhood matching based on your priorities",
  "School district research and tour coordination",
  "Virtual home tours before you arrive",
  "Coordination with your current agent",
  "Cost of living and budget comparison",
  "Commute time analysis to your workplace",
  "Community and lifestyle matching",
  "Moving company referrals and coordination",
  "Utility setup assistance and provider recommendations",
  "Local service provider recommendations",
  "HOA and community fee analysis",
  "Property tax comparison by area",
];

export default function RelocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(relocationSchema) }}
      />
      <Navbar />
      <PageHero
        imageKey="relocationHub"
        pagePath="/relocation"
        badge="Dr. Jan Duffy, REALTOR®"
        title="Relocating to Las Vegas?"
      >
        <p className="text-xl md:text-2xl text-white/85 mb-8 max-w-3xl mx-auto">Dr. Jan Duffy makes your move seamless. Through a nationwide
              referral network, she coordinates your relocation from anywhere in the country.
              Whether you're moving from California, the Midwest, or across the globe, Dr. Jan Duffy 
              provides comprehensive relocation services to ensure your transition is stress-free.</p>
        <div className="flex flex-wrap justify-center gap-4 text-sm text-white/80">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Nationwide Referral Network</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Virtual Home Tours</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> School Research</span>
            </div>
      </PageHero>
      <main className="pb-16">
        <div className="container mx-auto px-4">

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Why People Are Moving to Las Vegas</h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              Las Vegas draws buyers from across the country, from first-time condo owners to
              retirees. Here's why so 
              many people are making the move to Southern Nevada.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">Nevada has no state personal income tax</p>
              </div>
              <div className="text-center">
                <Sun className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Sunny, Dry Climate</h3>
                <p className="text-slate-400 text-sm">Year-round outdoor lifestyle with golf, hiking, and recreation</p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Affordable Housing</h3>
                <p className="text-slate-400 text-sm">City of Las Vegas condo median: $290,000 in November 2026 (Rechat market data)</p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Economy</h3>
                <p className="text-slate-400 text-sm">Sports, tech, healthcare, and entertainment job growth</p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Relocation Guidance
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Moving to a new city is stressful enough. I handle everything from neighborhood
                tours to school research to contractor referrals so you can focus on your new
                beginning. And through my nationwide referral network, I can
                coordinate with your agent back home to make the transition seamless. My goal is to 
                make Las Vegas feel like home before you even arrive."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, REALTOR® | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* Relocation Services */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Comprehensive Relocation Services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Relocating involves much more than just finding a home. Dr. Jan Duffy provides 
              end-to-end relocation services that address every aspect of your move, from 
              neighborhood selection to utility setup and local provider recommendations.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relocationServices.map((service) => (
                <div key={service} className="flex items-center bg-white p-4 rounded-lg border border-slate-200">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Popular Relocation Destinations
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Choosing the right neighborhood is crucial for a successful relocation. Each Las 
              Vegas community offers a unique lifestyle, price point, and amenities. Dr. Jan 
              helps you identify which area matches your priorities—whether that's schools, 
              commute times, outdoor access, or community feel.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularRelocationAreas.map((area) => (
                <div
                  key={area.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{area.name}</h3>
                  <p className="text-sm text-blue-600 mb-3">Look for: {area.best}</p>
                  <p className="text-slate-600 text-sm">{area.highlights}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/neighborhoods" className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center">
                Explore All Neighborhoods <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* School Information */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Schools & Education
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Many buyers ask about schools; check current CCSD and state ratings when 
              relocating. Las Vegas offers a range of public, charter, and private school 
              options. Dr. Jan provides detailed school research to help you make informed decisions.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <School className="h-5 w-5 text-blue-600 mr-2" />
                  School Attendance Zones
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Summerlin:</strong> Palo Verde HS, West Career & Tech Academy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Henderson:</strong> Coronado HS, Green Valley HS, The Meadows</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Private:</strong> The Meadows, Bishop Gorman, Faith Lutheran</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  School Research Services
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Assigned schools for each address (check zoning with CCSD)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Zoned school identification for specific addresses</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Magnet and charter school options</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Private school recommendations</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Coming From California */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Moving from California?</h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              California to Nevada is one of the most popular relocation routes in the country. 
              Many Californians move to Las Vegas for lower housing costs and no state income tax.
              Here is what to compare.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Save</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>• <strong>State income tax:</strong> Nevada has none; ask your tax adviser what that means for you</li>
                  <li>• <strong>Condo prices:</strong> $290,000 City of Las Vegas condo median, Nov 2026 (Rechat)</li>
                  <li>• <strong>Valley condos:</strong> $263,500 median, Nov 2026 (Las Vegas REALTORS®)</li>
                  <li>• <strong>Property taxes:</strong> Compare your county&apos;s rate with Clark County&apos;s</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Gain</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>• <strong>Walkable downtown:</strong> Arts District, Main Street and Symphony Park</li>
                  <li>• <strong>Outdoor recreation:</strong> Red Rock, Lake Mead, skiing</li>
                  <li>• <strong>Entertainment:</strong> World-class dining, shows, sports</li>
                  <li>• <strong>Easy visits back:</strong> 4-hour drive, 1-hour flight to SoCal</li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link 
                href="/buyers/california-relocator" 
                className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                California Relocator Guide <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Referral Network */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Nationwide Referral Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              A nationwide referral network 
              provides seamless coordination for relocations. Your agent back home can connect 
              directly with Dr. Jan to ensure a smooth transition—no gaps, no miscommunication.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Nationwide Network</h3>
                <p className="text-slate-600 text-sm">
                  Seamless referrals from agents in the country directly to Dr. Jan
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Coordinated Transactions</h3>
                <p className="text-slate-600 text-sm">
                  Sell your current home and buy in Las Vegas with coordinated timelines
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Trusted Referrals</h3>
                <p className="text-slate-600 text-sm">
                  Dr. Jan can recommend a trusted agent in your area
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Relocation Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Moving to a new city raises many questions. Here are answers to the most common 
              concerns from people relocating to Las Vegas.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "Can you help me find a home before I move?",
                  a: "Absolutely. Dr. Jan provides virtual tours, video walkthroughs, and detailed neighborhood analysis so you can purchase confidently before relocating. Many clients buy their Las Vegas home without ever visiting in person until closing day.",
                },
                {
                  q: "Which areas should I look at when relocating to Las Vegas?",
                  a: "It depends on the home you want. Downtown and the Arts District have condos and lofts near Main Street and The Smith Center. Summerlin, Henderson (including Green Valley and Inspirada) and Skye Canyon have more detached homes, parks and trails. For schools, look up the zoned schools for a specific address with CCSD. Dr. Jan matches areas to your commute, budget, size and lifestyle.",
                },
                {
                  q: "How does the cost of living compare to California?",
                  a: "Housing is usually the biggest difference: the City of Las Vegas condo median was $290,000 in November 2026 (Rechat market data), and the valley single-family median was $476,000 (Las Vegas REALTORS®). Nevada also has no state personal income tax. Compare these with your current costs, and ask a tax adviser about your own situation.",
                },
                {
                  q: "Do you help coordinate the sale of my current home too?",
                  a: "Yes! Through her referral network, Dr. Jan can connect you with a trusted agent in your current city. This coordination ensures both transactions stay on track with synchronized timelines for a seamless transition.",
                },
                {
                  q: "What's the job market like in Las Vegas?",
                  a: "Las Vegas has diversified beyond gaming and hospitality. Large employers include healthcare (Intermountain Health, UMC), technology (Switch), sports (Raiders, Golden Knights, Aces), logistics (Amazon) and professional services.",
                },
                {
                  q: "Where can I find crime data for a neighborhood?",
                  a: "Crime data is public: LVMPD and Henderson Police both publish crime maps online, so you can look up any address yourself.",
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planning Your Move to Las Vegas?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Let Dr. Jan Duffy make your relocation stress-free.
              Whether you're moving next month or exploring options, a free consultation can help 
              you understand the Las Vegas market and plan your transition.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001980"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1980
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <RealScoutListings />
      <Footer />
    </>
  );
}
