/**
 * Shared FAQ data — kept outside of 'use client' modules so Server Components
 * (e.g. FAQSchema / SchemaScript) can safely map over these values during SSR.
 */

export interface FAQ {
  question: string;
  answer: string;
}

/**
 * Home page FAQs for downtown / midtown Las Vegas condos.
 * Facts: City of Las Vegas, 18b.org, The Smith Center, Rechat market data
 * (condos & townhomes, Dec 2025 – Nov 2026). Last updated December 26, 2026.
 */
export const defaultFaqs: FAQ[] = [
  {
    question: "Where exactly is the Las Vegas Arts District?",
    answer:
      "The 18b Las Vegas Arts District takes its name from its original 18 blocks. The 18b Arts District group describes it as the area between Las Vegas Boulevard and I-15, from Hoover Avenue to Colorado Avenue. Main Street and Charleston Boulevard run through the middle. Condos just outside the line are often marketed as \"Arts District\" too, so Dr. Jan checks each address against the city's map.",
  },
  {
    question: "Which ZIP codes cover downtown Las Vegas condos?",
    answer:
      "Mostly 89101 (the downtown core, City Hall and the north Arts District), 89106 (The Smith Center and Symphony Park), 89102 (the west edge of the Arts District along Commerce Street) and 89104 (Main Street south of Charleston). From December 2025 through November 2026, condos and townhomes sold for an average of about $346,100 in 89101 (45 sales), $272,100 in 89106 (18 sales), $243,700 in 89102 (67 sales) and $180,000 in 89104 (22 sales). Source: Rechat market data.",
  },
  {
    question: "Can I get around downtown without a car?",
    answer:
      "Many errands, yes. The City of Las Vegas runs the free Downtown Loop shuttle with stops in the Arts District, Brewery Row, Fremont East, the Fremont Street Experience, Symphony Park, the Las Vegas North Premium Outlets and The Strat. It runs Sunday through Thursday 11 a.m. to 6 p.m. and Friday and Saturday 3 to 10 p.m. Check the city's Downtown Loop page for current stops.",
  },
  {
    question: "What is at Symphony Park?",
    answer:
      "Symphony Park is a 61-acre city development on a former rail yard. It holds The Smith Center for the Performing Arts, DISCOVERY Children's Museum, the Cleveland Clinic Lou Ruvo Center for Brain Health and more than 600 apartments, with more towers under construction and a planned Las Vegas Museum of Art.",
  },
  {
    question: "How do I find out a building's HOA dues and rental rules?",
    answer:
      "From the HOA itself. Under Nevada law (NRS 116.4109) the seller gives the buyer the association's resale package, which includes the current dues, the budget, a summary of the reserve study and the CC&Rs that set rental rules. Dr. Jan reads it with you during your review period. Dues and rental rules change, so this site does not list them.",
  },
  {
    question: "Do you provide free condo valuations?",
    answer:
      "Yes. Dr. Jan compares your unit with recent sales in the same building and nearby buildings, then walks you through the number. Call (702) 500-1980 for a no-obligation consultation.",
  },
];

/** Normalize FAQ items for JSON-LD schema helpers */
export function getFAQSchemaData(faqs: FAQ[]) {
  return faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer,
  }));
}
