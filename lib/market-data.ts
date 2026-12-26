/**
 * Sourced market figures for midtownvegascondos.com.
 * Every number here has a source and a period. Update them together.
 * Last updated: December 26, 2026.
 */

export const LAST_UPDATED = "December 26, 2026";

/**
 * Condo & townhome sales by downtown ZIP code, 12 months (Dec 2025 – Nov 2026).
 * Source: Rechat market data (property type condo_townhome), read Dec 26, 2026.
 * Monthly sales are small, so these are 12-month totals and averages:
 * average sale = total sales volume ÷ homes sold; days and $/sq ft are
 * weighted by homes sold each month. "Active" is the November 2026 count.
 */
export const downtownCondoZips = {
  source: "Rechat market data",
  period: "December 2025 – November 2026",
  rows: [
    {
      zip: "89101",
      label: "ZIP 89101",
      note: "Includes 921 S. Main St. (north Arts District) and City Hall at 495 S. Main St.",
      sold: 45,
      averagePrice: 346100,
      averageDays: 75,
      pricePerSqFt: 284,
      activeNov: 80,
    },
    {
      zip: "89106",
      label: "ZIP 89106",
      note: "Includes The Smith Center at 361 Symphony Park Ave.",
      sold: 18,
      averagePrice: 272100,
      averageDays: 32,
      pricePerSqFt: 211,
      activeNov: 25,
    },
    {
      zip: "89102",
      label: "ZIP 89102",
      note: "Includes the Arts District's west edge along S. Commerce St.",
      sold: 67,
      averagePrice: 243700,
      averageDays: 47,
      pricePerSqFt: 197,
      activeNov: 56,
    },
    {
      zip: "89104",
      label: "ZIP 89104",
      note: "Includes the antique shops on S. Main St. south of Charleston Blvd.",
      sold: 22,
      averagePrice: 180000,
      averageDays: 58,
      pricePerSqFt: 165,
      activeNov: 10,
    },
  ],
} as const;

/**
 * City of Las Vegas, condos & townhomes, November 2026.
 * Source: Rechat market data ("Las Vegas, Las Vegas Valley, Nevada").
 */
export const cityCondoNov2026 = {
  source: "Rechat market data",
  period: "November 2026",
  area: "City of Las Vegas",
  medianPrice: 290000,
  medianPriceFormatted: "$290,000",
  yearAgoMedianFormatted: "$276,000",
  changeYoY: "up 5.1%",
  sold: 88,
  medianDays: 45,
  activeListings: 857,
  pricePerSqFt: 222,
};

/** Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS® (released Dec 8, 2026). */
export const valleyNov2026 = {
  source: "Las Vegas REALTORS®",
  period: "November 2026",
  label: "Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®",
  singleFamilyMedian: "$476,000",
  singleFamilyChange: "down 2.7% from a year earlier",
  condoMedian: "$263,500",
  condoChange: "down 13.3% from a year earlier",
  singleFamilyWithoutOffers: "7,753",
  condosWithoutOffers: "2,779",
  condosWithoutOffersChange: "up 6.4%",
  singleFamilySold: "1,602",
  monthsSupply: "nearly 7 months (5 a year ago)",
  homesSoldWithin60Days: "69.2%",
  condosSoldWithin60Days: "59.8%",
  cashShare: "26.7%",
};

/** Freddie Mac PMMS, 30-year fixed, week of Dec 24, 2026. */
export const mortgageRate = {
  source: "Freddie Mac Primary Mortgage Market Survey",
  week: "week of December 24, 2026",
  thirtyYear: "7.21%",
  weekBefore: "7.15%",
  yearAgo: "6.18%",
};

/** FHA loan limit, Clark County, 2026. */
export const fhaLimitClarkCounty2026 = "$541,287";

export function formatUsd(n: number): string {
  return "$" + n.toLocaleString("en-US");
}
