import Navbar from "@/components/layouts/Navbar";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import RealScoutSimpleSearch from "@/components/realscout/RealScoutSimpleSearch";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import AgentPhoto from "@/components/shared/AgentPhoto";
import Link from "next/link";
import Image from "next/image";
import { Phone, Palette, Store, Landmark, Theater, Sparkles } from "lucide-react";
import { DEFAULT_CONFIG } from "@/lib/domain-config";
import { agentInfo, homePageTitle, midtownAreas, siteConfig } from "@/lib/site-config";
import {
  cityCondoNov2026,
  downtownCondoZips,
  formatUsd,
  LAST_UPDATED,
  valleyNov2026,
} from "@/lib/market-data";
import { defaultFaqs } from "@/lib/faqs";
import { getHeroImage } from "@/lib/hero-images";
import {
  generatePageHeroSchemaGraph,
  withPageHeroMetadata,
} from "@/lib/image-seo";
import SchemaScript, { FAQSchema } from "@/components/SchemaScript";
import type { Metadata } from "next";

/** ISR — homepage stays cacheable (no headers()) for mobile TTFB/LCP. */
export const revalidate = 3600;

const config = DEFAULT_CONFIG;

export const metadata: Metadata = withPageHeroMetadata("/", {
  title: homePageTitle,
  description: config.description,
  keywords: config.keywords,
});

export default function Home() {
  const homeHero = getHeroImage("homeStripDusk");

  const heroPageSchema = generatePageHeroSchemaGraph({
    imageKey: "homeStripDusk",
    pagePath: "/",
    pageName: config.heroHeadline,
    pageDescription: config.description,
  });

  return (
    <>
      <SchemaScript schema={heroPageSchema} id="home-hero-schema" />
      <FAQSchema faqs={defaultFaqs} />
      <Navbar />
      <main>
        {/* Domain-Aware Hero */}
        <section className="relative bg-slate-950 text-white py-24 md:py-32 overflow-hidden">
          <Image
            src={homeHero.src}
            alt={homeHero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
            title={homeHero.caption}
          />
          {/* Light scrim for text contrast — keeps the photo dominant */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/55" />
          <div className="relative z-10 container mx-auto px-4 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]">
            {config.ctaBadge && (
              <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
                {config.ctaBadge}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {config.heroHeadline}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-3xl mx-auto">
              {config.heroSubheadline}
            </p>

            <div className="mb-8 flex flex-col items-center gap-4">
              <AgentPhoto size="md" className="border-blue-400/50" />
              <p className="text-sm text-white/70">
                {agentInfo.name}, {agentInfo.title}
              </p>
            </div>

            {/* Primary CTAs in the first viewport — RealScout loads below for LCP */}
            <div className="mb-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center justify-center rounded-md bg-blue-600 px-8 py-3.5 text-lg font-bold text-white transition-colors hover:bg-blue-700"
              >
                <Phone className="mr-2 h-5 w-5" aria-hidden />
                Call {agentInfo.phone}
              </a>
              <Link
                href="/listings"
                className="inline-flex items-center justify-center rounded-md border-2 border-white/80 bg-white/10 px-8 py-3.5 text-lg font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Browse Midtown Listings
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">500+</span>
                <span>Families Helped</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Since 2008</span>
                <span>Licensed</span>
              </div>
            </div>

            <figure className="mt-10 mx-auto max-w-2xl border-t border-white/20 pt-4 text-left md:text-center">
              <figcaption
                data-hero-caption
                className="text-xs leading-relaxed text-white/70 md:text-sm"
              >
                <span className="font-medium text-white/85">{homeHero.caption}</span>
                <span className="mt-1 block text-white/50">
                  Photo credit: {agentInfo.name}, {siteConfig.name} · {homeHero.geoName}
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* RealScout search — below hero so LCP is not blocked by the UMD widget */}
        <section className="border-b border-slate-200 bg-white py-10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="mb-2 text-2xl font-bold text-slate-900 md:text-3xl">
              Search Midtown Vegas Condos
            </h2>
            <p className="mb-6 text-slate-600">
              Live MLS results with Dr. Jan Duffy — filter by price, beds, and building.
            </p>
            <div className="mx-auto flex max-w-2xl justify-center">
              <RealScoutSimpleSearch
                agentEncodedId={config.realscoutAgentId}
                className="w-full"
              />
            </div>
          </div>
        </section>

        {/* Downtown, district by district — sourced facts, not a shared template */}
        <section className="bg-white py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-12 max-w-4xl text-center">
              <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
                Downtown Las Vegas, District by District
              </h2>
              <p className="text-lg text-slate-600">
                Midtown condos sit where the Arts District, Main Street, Symphony Park and
                Fremont Street meet. Here is what is in each one, from the people who run them.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {midtownAreas.map((area, i) => {
                const Icon = [Palette, Store, Landmark, Theater, Sparkles][i] ?? Palette;
                return (
                  <article
                    key={area.slug}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-6"
                  >
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                        <Icon className="h-5 w-5 text-blue-600" aria-hidden />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">{area.name}</h3>
                    </div>
                    <p className="mb-4 text-sm text-slate-700">{area.description}</p>
                    <ul className="mb-4 space-y-1 text-sm text-slate-700">
                      {area.highlights.map((h) => (
                        <li key={h} className="flex gap-2">
                          <span className="text-blue-600" aria-hidden>
                            •
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-slate-500">Source: {area.source}</p>
                  </article>
                );
              })}
              <article className="rounded-lg border border-blue-200 bg-blue-50 p-6">
                <h3 className="mb-3 text-lg font-bold text-slate-900">Getting Around</h3>
                <p className="mb-3 text-sm text-slate-700">
                  The city&apos;s free Downtown Loop shuttle links the Arts District, Brewery Row,
                  Fremont East, the Fremont Street Experience, Symphony Park, the North Premium
                  Outlets and The Strat.
                </p>
                <p className="mb-4 text-sm text-slate-700">
                  Hours: Sunday–Thursday 11 a.m.–6 p.m.; Friday–Saturday 3–10 p.m. On First
                  Friday a special route runs from the City Hall garage at 495 S. Main St.
                </p>
                <p className="text-xs text-slate-500">
                  Source: City of Las Vegas, Downtown Loop page (read {LAST_UPDATED})
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Market figures: downtown ZIP codes (Rechat), city and valley context */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-3">
                Downtown Condo Sales by ZIP Code
              </h2>
              <p className="text-slate-400">
                Condos and townhomes, {downtownCondoZips.period}. Downtown sees only a few
                condo sales a month, so these are 12-month totals and averages.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {downtownCondoZips.rows.map((row) => (
                <div key={row.zip} className="rounded-lg border border-slate-700 p-5 text-center">
                  <div className="text-slate-300 text-sm font-semibold mb-1">{row.label}</div>
                  <div className="text-3xl font-bold text-blue-400 mb-1">
                    {formatUsd(row.averagePrice)}
                  </div>
                  <div className="text-slate-400 text-xs mb-3">average sale price</div>
                  <div className="text-slate-300 text-xs">
                    {row.sold} sold · {row.averageDays} days on market (average) · $
                    {row.pricePerSqFt}/sq ft
                  </div>
                  <div className="text-slate-400 text-xs mt-1">
                    {row.activeNov} for sale in November 2026
                  </div>
                  <div className="text-slate-500 text-xs mt-3">{row.note}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-400 mt-8 max-w-3xl mx-auto">
              Source: {downtownCondoZips.source}, {downtownCondoZips.period}. For the whole{" "}
              {cityCondoNov2026.area} in {cityCondoNov2026.period}, the condo and townhome
              median was {cityCondoNov2026.medianPriceFormatted} ({cityCondoNov2026.changeYoY}{" "}
              from {cityCondoNov2026.yearAgoMedianFormatted} a year earlier), with{" "}
              {cityCondoNov2026.sold} sales (Source: {cityCondoNov2026.source}). Valley-wide,
              the condo median was {valleyNov2026.condoMedian}, {valleyNov2026.condoChange}, and{" "}
              {valleyNov2026.condosSoldWithin60Days} of condos sold within 60 days (
              {valleyNov2026.label}).
            </p>
            <div className="text-center mt-8">
              <Link href="/market-report" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors">
                Full Market Report
              </Link>
            </div>
          </div>
        </section>

        <RealScoutListings />
        <WhyChooseUs />
        <ReviewsSection />
        <FAQSection
          title="Downtown Las Vegas Condo FAQs"
          subtitle="Where things are, what condos sell for, and how to check a building"
        />

        {/* Domain-Specific CTA */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call {agentInfo.phone}
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Dr. Jan Duffy | REALTOR®
            </p>
            <p className="mt-2 text-blue-200 text-xs">Last updated: {LAST_UPDATED}</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
