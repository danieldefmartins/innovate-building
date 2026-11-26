import type { ReactNode } from "react";

export type BlogCategory = "ADU Guides" | "Cost Guides" | "How-To" | "Local Insights" | "Seasonal Tips";

export const BLOG_CATEGORIES: BlogCategory[] = [
  "ADU Guides",
  "Cost Guides",
  "How-To",
  "Local Insights",
  "Seasonal Tips",
];

export interface BlogArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: () => ReactNode;
  publishDate: string;
  category: BlogCategory;
  readTime: string;
  metaDescription: string;
  heroImage?: string;
  relatedServices: string[];
  relatedCities: string[];
  /** Optional "Short answer" box shown above the article body. */
  shortAnswer?: string;
  /** Optional FAQs shown after the article and emitted as FAQPage JSON-LD. */
  faqs?: { q: string; a: string }[];
  /** Last meaningful update (ISO date) for Article JSON-LD. */
  updatedDate?: string;
}

// Content is defined inline as JSX factory functions in blog-content.tsx
// to keep this file focused on metadata.
// We re-export from there after defining the metadata here.

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "basement-egress-window-ceiling-height-massachusetts",
    title: "Basement Bedroom Rules in MA: Egress and Ceiling Height",
    excerpt:
      "Want a legal bedroom in the basement? The two things that decide it are an emergency escape opening and ceiling height. Here is what Massachusetts inspectors look for and how we solve the usual problems.",
    content: () => null,
    publishDate: "2026-11-26",
    category: "How-To",
    readTime: "7 min read",
    metaDescription:
      "Massachusetts basement bedroom rules: egress window size, window wells, ceiling height under beams and ducts, smoke and CO alarms and permits.",
    heroImage: "/images/2806dc8e-2499-4d7c-b737-1de435ac7cfe.jpg",
    relatedServices: ["basement-renovation", "adu-construction"],
    relatedCities: ["boston", "somerville", "medford"],
    shortAnswer:
      "A basement bedroom in Massachusetts needs an emergency escape opening (usually an egress window with about 5.7 sq ft of clear opening, at least 24 inches high and 20 inches wide, with the sill no higher than 44 inches off the floor), enough ceiling height for a habitable room, and smoke and carbon monoxide alarms. Your town's building inspector confirms the exact numbers before you build.",
    faqs: [
      { q: "Can I call a basement room a bedroom without an egress window?", a: "Not legally. A room used for sleeping needs an emergency escape opening, either a code-size egress window or a door straight to the outside. Without one the room can be an office, gym or family room, but it should not be listed or used as a bedroom." },
      { q: "Does a bulkhead count as basement egress?", a: "Sometimes. The model code the Massachusetts residential code is built on allows an exterior bulkhead with stairs to serve as the escape route when it opens directly from the basement and meets the size rules. Many older bulkheads do not. The local inspector decides, so we check it on the first visit." },
      { q: "How low can ducts and beams hang in a finished basement?", a: "The model code allows beams, girders and ducts to drop to about 6 feet 4 inches above the finished floor while the main ceiling stays near 7 feet. Massachusetts amendments and your inspector have the final word, so measure before you design and plan soffits around the low spots." },
      { q: "Do I need a permit to add an egress window?", a: "Yes. Cutting a new opening in a foundation wall is structural work, so it needs a building permit, and the new window and well are inspected. We pull the permit as part of the basement job." },
      { q: "Who can help me plan a basement bedroom near Boston?", a: "We can. Innovate Building finishes basements across Greater Boston and Southern New Hampshire. Call (781) 528-0069 or request a free estimate and we will measure the egress and headroom on the first visit." },
    ],
  },
  {
    slug: "fiber-cement-vs-vinyl-siding-new-england",
    title: "Fiber Cement vs. Vinyl Siding for New England Homes",
    excerpt:
      "Fiber cement (like James Hardie) or vinyl? How each one handles New England cold, salt air, sun and moisture, what each needs in upkeep, and how we help homeowners choose.",
    content: () => null,
    publishDate: "2026-11-26",
    category: "Local Insights",
    readTime: "8 min read",
    metaDescription:
      "Fiber cement vs. vinyl siding in New England: cold-weather cracking, moisture, paint, fire, historic districts and upkeep. Which fits your house.",
    heroImage: "/images/IMG_5637.jpeg",
    relatedServices: ["siding", "windows-doors"],
    relatedCities: ["boston", "quincy", "newton"],
    shortAnswer:
      "For most New England homes fiber cement (such as James Hardie) is the more durable, better-looking choice and stands up to impact, fire and sun, but it costs more and needs repainting over the years. Vinyl costs less and never needs paint, but it gets brittle in deep cold and can warp from reflected sun. The installation details behind either one matter more than the brand.",
    faqs: [
      { q: "Is fiber cement or vinyl better for cold New England winters?", a: "Fiber cement. It barely moves with temperature and does not get brittle in the cold. Vinyl expands and shrinks a lot between July and January and can crack if it is hit in deep cold, though a good installation with room to move limits the problems." },
      { q: "Is insulated vinyl as good as fiber cement?", a: "Insulated vinyl is stiffer and quieter than plain vinyl and adds a little insulation, but it is still vinyl: it moves with temperature and can be damaged by heat. It is a good mid-range option. Fiber cement is still harder to dent, does not burn and holds paint." },
      { q: "How often does fiber cement siding need painting?", a: "Factory-finished boards usually go many years before needing paint, and site-painted boards sooner, depending on sun exposure and paint quality. South and west walls fade first. The manufacturer's finish warranty is the best guide for your product." },
      { q: "Can I use vinyl siding in a historic district?", a: "Often not. Many Massachusetts local historic districts limit or review siding materials, and some do not allow vinyl. Check with your town's historic commission before you choose. Fiber cement is accepted more often, but approval is still case by case." },
      { q: "Do you give free siding estimates in Boston?", a: "Yes. We look at the house, the trim and the condition of the wall and give you a written estimate for fiber cement and vinyl. Call (781) 528-0069 or request one online." },
    ],
  },
  {
    slug: "attic-conversion-massachusetts",
    title: "Attic Conversions in Massachusetts: What It Takes",
    excerpt:
      "Turning an attic into a bedroom, office or suite can beat building an addition, if the headroom, floor, stairs and insulation work. A Boston-area contractor's checklist.",
    content: () => null,
    publishDate: "2026-11-26",
    category: "How-To",
    readTime: "8 min read",
    metaDescription:
      "Attic conversions in Massachusetts: headroom rules, floor joists, code stairs, egress, insulation, ice dams, dormers and permits. What to check first.",
    heroImage: "/images/IMG_2317.jpeg",
    relatedServices: ["home-addition", "home-remodeling", "adu-construction"],
    relatedCities: ["boston", "cambridge", "arlington"],
    shortAnswer:
      "An attic can usually become living space if it has enough headroom (about 7 feet over at least half the room), floor joists that can carry a floor load or can be reinforced, room for a real code-compliant stair, an escape window for any bedroom, and a plan for insulation that keeps heat in without causing ice dams. Dormers fix most headroom problems. It needs a building permit and often an engineer.",
    faqs: [
      { q: "How much headroom does an attic conversion need?", a: "Under the model code Massachusetts builds on, a habitable room with a sloped ceiling needs about 7 feet of height over at least half of its required floor area, and floor space under 5 feet tall does not count toward room size. If you fall short, a shed or gable dormer is the usual fix." },
      { q: "Can I use a pull-down ladder for a finished attic?", a: "No. Once an attic becomes a bedroom, office or other living space it needs a permanent stair that meets code for riser height, tread depth, width, headroom and handrails. Finding room for that stair is often the hardest part of the design." },
      { q: "Will my attic floor hold a bedroom?", a: "Not always. Many older Massachusetts homes have attic joists sized only to hold up the ceiling below. An engineer checks the span and size, and the fix is usually sistering or adding joists. Roof trusses cannot be cut or converted without an engineered redesign." },
      { q: "Do I need a permit for an attic conversion in Massachusetts?", a: "Yes. Turning an attic into living space is a change to habitable space and needs a building permit, plus electrical, plumbing and mechanical permits for the trades. Dormers may also need zoning review for height or the number of stories." },
      { q: "Can my attic become an ADU?", a: "Sometimes. Massachusetts allows one ADU by right on most single-family lots, and an attic unit counts if it meets the size limit, building code and fire separation rules. Separate access is the usual obstacle. We check it during a feasibility visit." },
    ],
  },
  {
    slug: "massachusetts-adu-law-2026-guide",
    title: "The New Massachusetts ADU Law Explained: What You Can Build By Right (2026)",
    excerpt:
      "Massachusetts now allows accessory dwelling units by right on single-family lots statewide. Here's exactly what the law allows, what towns can no longer block, and how to take advantage.",
    content: () => null,
    publishDate: "2026-07-18",
    category: "ADU Guides",
    readTime: "9 min read",
    metaDescription:
      "Massachusetts ADU law 2026: build up to 900 sq ft by right on single-family lots — no special permit. What the Affordable Homes Act allows, town limits, parking, and rental rules.",
    heroImage: "/images/007c6dcb-df1c-40eb-86b1-0f8aba58d123.jpg",
    relatedServices: ["adu-construction", "home-addition"],
    relatedCities: ["boston", "newton", "medford"],
  },
  {
    slug: "adu-cost-massachusetts-2026",
    title: "How Much Does It Cost to Build an ADU in Massachusetts? (2026 Guide)",
    excerpt:
      "Real 2026 ADU construction costs in Greater Boston — basement conversions, garage conversions, and detached backyard cottages — plus the hidden costs most homeowners miss.",
    content: () => null,
    publishDate: "2026-07-15",
    category: "ADU Guides",
    readTime: "10 min read",
    metaDescription:
      "ADU costs in Massachusetts range from $80K basement conversions to $500K+ detached units. 2026 price breakdown by ADU type, cost drivers, septic, utilities, and ROI.",
    heroImage: "/images/51bb4475-9338-40a4-8ba0-f6052b36d22a.jpg",
    relatedServices: ["adu-construction", "basement-renovation"],
    relatedCities: ["boston", "quincy", "wellesley"],
  },
  {
    slug: "types-of-adus-massachusetts",
    title: "Detached, Attached, or Internal? Choosing the Right Type of ADU for Your Property",
    excerpt:
      "Backyard cottage, garage conversion, basement apartment, or addition? A practical comparison of every ADU type allowed in Massachusetts — with costs, timelines, and trade-offs.",
    content: () => null,
    publishDate: "2026-07-11",
    category: "ADU Guides",
    readTime: "8 min read",
    metaDescription:
      "Compare all ADU types allowed in Massachusetts: detached cottages, garage conversions, basement ADUs, attached additions. Size rules, costs, and which fits your lot.",
    heroImage: "/images/18ff43a8-9118-4267-b7d4-ea3274361f3f.jpg",
    relatedServices: ["adu-construction", "basement-renovation"],
    relatedCities: ["somerville", "cambridge", "newton"],
  },
  {
    slug: "adu-permit-process-massachusetts",
    title: "How to Get an ADU Permit in Massachusetts: Step-by-Step (2026)",
    excerpt:
      "By right doesn't mean no permit. Here's the actual ADU approval process in Massachusetts — feasibility, plans, building permit, inspections — and how long each step takes.",
    content: () => null,
    publishDate: "2026-07-08",
    category: "ADU Guides",
    readTime: "8 min read",
    metaDescription:
      "Massachusetts ADU permit process explained: building permit steps, what towns can still require, setbacks, septic review, inspection schedule, and realistic timelines.",
    heroImage: "/images/IMG_0334.jpeg",
    relatedServices: ["adu-construction", "new-construction"],
    relatedCities: ["boston", "medford", "quincy"],
  },
  {
    slug: "adu-rental-income-massachusetts",
    title: "ADU Rental Income in Greater Boston: What Homeowners Actually Earn",
    excerpt:
      "One-bedroom ADUs in Greater Boston rent for $2,000–$3,000/month. Here's the real ROI math, the rental rules you must follow, and how an ADU changes your property value.",
    content: () => null,
    publishDate: "2026-07-03",
    category: "ADU Guides",
    readTime: "9 min read",
    metaDescription:
      "ADU rental income in Massachusetts: realistic Greater Boston rents, payback timelines, long-term rental rules, the short-term rental ban, and property value impact.",
    heroImage: "/images/IMG_8249.jpeg",
    relatedServices: ["adu-construction"],
    relatedCities: ["boston", "somerville", "brookline"],
  },
  {
    slug: "garage-conversion-adu-massachusetts",
    title: "Garage-to-ADU Conversions in Massachusetts: Costs, Rules, and What to Expect",
    excerpt:
      "Your garage may be the cheapest path to a legal rental unit. What a Massachusetts garage conversion really involves — foundation, insulation, utilities — and what it costs in 2026.",
    content: () => null,
    publishDate: "2026-06-26",
    category: "ADU Guides",
    readTime: "8 min read",
    metaDescription:
      "Garage conversion ADU in Massachusetts: 2026 costs ($120K–$220K), slab and insulation requirements, utility runs, permits, and how long conversion takes.",
    heroImage: "/images/IMG_2327.jpeg",
    relatedServices: ["adu-construction", "home-remodeling"],
    relatedCities: ["medford", "quincy", "newton"],
  },
  {
    slug: "adu-for-family-multigenerational-massachusetts",
    title: "In-Law Suites Reinvented: Building an ADU for Aging Parents or Adult Kids",
    excerpt:
      "Multigenerational living is the #1 reason Massachusetts families build ADUs. How to design one that gives everyone privacy — and holds its value as a rental later.",
    content: () => null,
    publishDate: "2026-06-19",
    category: "ADU Guides",
    readTime: "7 min read",
    metaDescription:
      "Design an ADU in-law suite in Massachusetts: aging-in-place features, universal design, privacy layouts, and building for family now with rental flexibility later.",
    heroImage: "/images/IMG_9086.jpeg",
    relatedServices: ["adu-construction", "home-addition"],
    relatedCities: ["newton", "wellesley", "brookline"],
  },
  {
    slug: "adu-financing-massachusetts",
    title: "How to Finance an ADU in Massachusetts: HELOCs, Construction Loans & State Programs",
    excerpt:
      "An ADU is a six-figure project — but you don't need six figures in cash. Every financing route Massachusetts homeowners use, including the state's new ADU incentive program.",
    content: () => null,
    publishDate: "2026-06-12",
    category: "ADU Guides",
    readTime: "8 min read",
    metaDescription:
      "ADU financing in Massachusetts: HELOC vs cash-out refi vs renovation and construction loans, plus the MHP ADU incentive program and how rental income offsets payments.",
    heroImage: "/images/IMG_5776.jpeg",
    relatedServices: ["adu-construction"],
    relatedCities: ["boston", "cambridge", "medford"],
  },
  {
    slug: "kitchen-remodel-cost-boston",
    title: "How Much Does a Kitchen Remodel Cost in Boston? (2026 Guide)",
    excerpt:
      "Get a realistic breakdown of kitchen remodel costs in the Greater Boston area — from budget refreshes to high-end gut renovations.",
    content: () => null, // replaced at bottom
    publishDate: "2026-01-15",
    category: "Cost Guides",
    readTime: "10 min read",
    metaDescription:
      "Kitchen remodel costs in Boston range from $25K to $120K+. Get a detailed 2026 price breakdown by project scope, materials, and neighborhood from a local contractor.",
    heroImage: "/images/IMG_9086.jpeg",
    relatedServices: ["kitchen-remodeling", "home-remodeling"],
    relatedCities: ["boston", "cambridge", "brookline"],
  },
  {
    slug: "how-to-choose-general-contractor-massachusetts",
    title: "How to Choose a General Contractor in Massachusetts",
    excerpt:
      "Hiring a contractor is the biggest decision in any renovation. Here's what to look for — and what red flags to avoid — in Massachusetts.",
    content: () => null,
    publishDate: "2026-01-22",
    category: "How-To",
    readTime: "9 min read",
    metaDescription:
      "Learn how to vet, compare, and hire a reliable general contractor in Massachusetts. Licensing requirements, questions to ask, and red flags to watch for.",
    heroImage: "/images/IMG_5776.jpeg",
    relatedServices: ["home-remodeling", "new-construction"],
    relatedCities: ["boston", "newton", "wellesley"],
  },
  {
    slug: "bathroom-renovation-cost-guide-boston",
    title: "Bathroom Renovation Cost Guide for Greater Boston Homeowners",
    excerpt:
      "Planning a bathroom renovation? Here's what Greater Boston homeowners actually pay — with cost ranges for every level of project.",
    content: () => null,
    publishDate: "2026-02-05",
    category: "Cost Guides",
    readTime: "9 min read",
    metaDescription:
      "Bathroom renovation costs in Greater Boston range from $15K to $60K+. Detailed 2026 pricing for fixtures, tile, labor, and full gut remodels.",
    heroImage: "/images/IMG_7399.jpeg",
    relatedServices: ["bathroom-remodeling", "home-remodeling"],
    relatedCities: ["boston", "quincy", "medford"],
  },
  {
    slug: "massachusetts-building-permits-homeowner-guide",
    title: "A Homeowner's Guide to Building Permits in Massachusetts",
    excerpt:
      "When do you need a building permit in Massachusetts? What does the process look like? A plain-English breakdown for homeowners.",
    content: () => null,
    publishDate: "2026-02-12",
    category: "Local Insights",
    readTime: "8 min read",
    metaDescription:
      "Learn when you need a building permit in Massachusetts, how to apply, typical costs, and what happens if you skip one. A homeowner-friendly guide.",
    heroImage: "/images/IMG_0895.jpeg",
    relatedServices: ["home-remodeling", "home-addition", "new-construction"],
    relatedCities: ["boston", "somerville", "framingham"],
  },
  {
    slug: "best-time-to-renovate-new-england",
    title: "The Best Time to Renovate Your Home in New England",
    excerpt:
      "Timing your renovation right can save money and headaches. Here's the seasonal breakdown for New England homeowners.",
    content: () => null,
    publishDate: "2026-02-20",
    category: "Seasonal Tips",
    readTime: "7 min read",
    metaDescription:
      "Discover the best months to start a home renovation in New England. Seasonal pros and cons for interior and exterior projects, plus contractor booking tips.",
    heroImage: "/images/IMG_6301.jpeg",
    relatedServices: ["home-remodeling", "roofing", "siding"],
    relatedCities: ["boston", "waltham", "needham"],
  },
  {
    slug: "basement-finishing-boston-complete-guide",
    title: "Basement Finishing in Boston: The Complete 2026 Guide",
    excerpt:
      "Turn your unfinished basement into livable space. Everything Boston homeowners need to know — costs, permits, moisture, and design ideas.",
    content: () => null,
    publishDate: "2026-03-01",
    category: "How-To",
    readTime: "11 min read",
    metaDescription:
      "Complete guide to finishing a basement in Boston. Costs ($30–$100/sq ft), moisture solutions, permit requirements, and design ideas from a local contractor.",
    heroImage: "/images/IMG_0164.jpeg",
    relatedServices: ["basement-renovation", "home-remodeling"],
    relatedCities: ["boston", "malden", "everett"],
  },
  {
    slug: "roofing-replacement-signs-new-england",
    title: "7 Signs You Need a Roof Replacement (New England Edition)",
    excerpt:
      "New England weather is brutal on roofs. Here are the seven warning signs that it's time for a replacement — not just a patch.",
    content: () => null,
    publishDate: "2026-03-10",
    category: "How-To",
    readTime: "8 min read",
    metaDescription:
      "Learn the 7 telltale signs your New England roof needs replacement. Age, curling shingles, leaks, ice damage, and more — plus what to expect from the process.",
    heroImage: "/images/15331c74-e597-45d2-9306-07925037e38e.jpg",
    relatedServices: ["roofing", "siding"],
    relatedCities: ["boston", "quincy", "natick"],
  },
  {
    slug: "home-addition-vs-moving-boston",
    title: "Home Addition vs. Moving: What Makes More Sense in Boston?",
    excerpt:
      "Need more space? In today's Boston housing market, building an addition may be smarter than buying a bigger house. Here's the math.",
    content: () => null,
    publishDate: "2026-03-18",
    category: "Local Insights",
    readTime: "9 min read",
    metaDescription:
      "Compare the costs of a home addition vs. buying a new home in Greater Boston. Real numbers, hidden costs, and the factors most homeowners overlook.",
    heroImage: "/images/007c6dcb-df1c-40eb-86b1-0f8aba58d123.jpg",
    relatedServices: ["home-addition", "new-construction"],
    relatedCities: ["boston", "newton", "brookline"],
  },
  {
    slug: "energy-efficient-upgrades-massachusetts-homes",
    title: "Top Energy-Efficient Upgrades for Massachusetts Homes",
    excerpt:
      "From insulation to windows to heat pumps — the upgrades that actually pay for themselves in Massachusetts, plus available rebates.",
    content: () => null,
    publishDate: "2026-04-01",
    category: "How-To",
    readTime: "10 min read",
    metaDescription:
      "Discover the best energy-efficient home upgrades for Massachusetts. Insulation, windows, heat pumps, and available Mass Save rebates explained by a local contractor.",
    heroImage: "/images/IMG_8255.jpeg",
    relatedServices: ["windows-doors", "siding", "roofing"],
    relatedCities: ["boston", "cambridge", "waltham"],
  },
  {
    slug: "deck-building-guide-boston-area",
    title: "Building a Deck in the Boston Area: Materials, Permits & Costs",
    excerpt:
      "Thinking about a new deck? Here's everything Boston-area homeowners need to know about materials, permits, costs, and timelines.",
    content: () => null,
    publishDate: "2026-04-10",
    category: "Cost Guides",
    readTime: "9 min read",
    metaDescription:
      "Complete guide to building a deck in the Boston area. Compare composite vs. wood costs, permit requirements, and what to expect from the building process.",
    heroImage: "/images/IMG_0343.jpeg",
    relatedServices: ["decks-outdoor", "home-remodeling"],
    relatedCities: ["boston", "quincy", "newton"],
  },

  // ─── NEW ARTICLES (April 2026) ─────────────────────────────────────────────
  {
    slug: "home-addition-cost-boston-2026",
    title: "How Much Does a Home Addition Cost in Boston? (2026 Pricing)",
    excerpt:
      "Thinking about adding space instead of moving? Here's what home additions actually cost in Greater Boston — from bump-outs to full second stories.",
    content: () => null,
    publishDate: "2026-04-15",
    category: "Cost Guides",
    readTime: "10 min read",
    metaDescription:
      "Home addition costs in Greater Boston range from $80K to $350K+. Get 2026 pricing for bump-outs, first-floor additions, second stories, and garage conversions.",
    heroImage: "/images/007c6dcb-df1c-40eb-86b1-0f8aba58d123.jpg",
    relatedServices: ["home-addition", "new-construction"],
    relatedCities: ["boston", "newton", "brookline", "wellesley"],
  },
  {
    slug: "siding-replacement-guide-massachusetts",
    title: "Siding Replacement in Massachusetts: Materials, Costs & What to Expect",
    excerpt:
      "Your siding takes a beating from New England weather. Here's everything you need to know about replacing it — from vinyl to fiber cement.",
    content: () => null,
    publishDate: "2026-04-18",
    category: "How-To",
    readTime: "9 min read",
    metaDescription:
      "Complete guide to siding replacement in Massachusetts. Compare vinyl, fiber cement, and wood costs. Learn about installation, insulation, and what to expect.",
    heroImage: "/images/IMG_6301.jpeg",
    relatedServices: ["siding", "roofing", "windows-doors"],
    relatedCities: ["boston", "quincy", "braintree", "weymouth"],
  },
  {
    slug: "how-to-plan-home-renovation-budget",
    title: "How to Plan a Home Renovation Budget (Without Going Over)",
    excerpt:
      "Budget overruns are the #1 fear for homeowners. Here's how to set a realistic renovation budget and actually stick to it.",
    content: () => null,
    publishDate: "2026-04-22",
    category: "How-To",
    readTime: "8 min read",
    metaDescription:
      "Learn how to plan a realistic home renovation budget. Tips on contingency funds, where to splurge vs. save, avoiding change orders, and getting accurate estimates.",
    heroImage: "/images/IMG_5776.jpeg",
    relatedServices: ["home-remodeling", "kitchen-remodeling", "bathroom-remodeling"],
    relatedCities: ["boston", "cambridge", "somerville"],
  },
  {
    slug: "new-construction-vs-renovation-boston",
    title: "New Construction vs. Renovation: Which Is Right for Your Boston Property?",
    excerpt:
      "Should you tear it down and start fresh, or renovate what you have? Here's how Boston homeowners should think about it.",
    content: () => null,
    publishDate: "2026-04-25",
    category: "Local Insights",
    readTime: "9 min read",
    metaDescription:
      "New construction vs. renovation in Boston: compare costs, timelines, permits, and ROI. Learn which option makes more sense for your property and budget.",
    heroImage: "/images/IMG_0895.jpeg",
    relatedServices: ["new-construction", "home-remodeling", "home-addition"],
    relatedCities: ["boston", "newton", "brookline", "cambridge"],
  },
  {
    slug: "winter-home-maintenance-new-england",
    title: "Winter Home Maintenance Checklist for New England Homeowners",
    excerpt:
      "New England winters are brutal on homes. Here's everything you should check, fix, and prepare before the first freeze.",
    content: () => null,
    publishDate: "2026-04-28",
    category: "Seasonal Tips",
    readTime: "7 min read",
    metaDescription:
      "Essential winter home maintenance checklist for Massachusetts and New Hampshire homeowners. Prevent ice dams, frozen pipes, drafts, and costly damage.",
    heroImage: "/images/15331c74-e597-45d2-9306-07925037e38e.jpg",
    relatedServices: ["roofing", "siding", "windows-doors"],
    relatedCities: ["boston", "lowell", "manchester-nh", "nashua-nh"],
  },
  {
    slug: "when-to-pour-concrete-new-england-boston",
    title: "When Can You Start Concrete Work in Massachusetts & New England?",
    excerpt:
      "Timing your foundation or concrete project in New England is critical. Here's when it's safe to pour — and when you're risking cracks, delays, and wasted money.",
    content: () => null,
    publishDate: "2026-04-30",
    category: "Seasonal Tips",
    readTime: "8 min read",
    metaDescription:
      "When can you pour concrete in Boston and New England? Learn the ideal temperatures, seasonal windows, and what happens if you pour too early. Expert advice from a 20+ year contractor.",
    heroImage: "/images/IMG_0895.jpeg",
    relatedServices: ["new-construction", "home-addition", "basement-renovation"],
    relatedCities: ["boston", "cambridge", "lowell", "manchester-nh", "nashua-nh", "quincy"],
  },
  {
    slug: "architect-engineer-drafter-home-plans-massachusetts",
    title: "Architect vs. Engineer vs. Drafter: The Smart Way to Plan Your Home Build in Massachusetts",
    excerpt:
      "You don't need to spend $20K on an architect before you even know what you want. Here's how smart homeowners in Boston plan their builds — and save thousands.",
    content: () => null,
    publishDate: "2026-05-02",
    category: "How-To",
    readTime: "10 min read",
    metaDescription:
      "Should you hire an architect, engineer, or drafter for your home addition or new build in Massachusetts? Learn how to save thousands by starting with a drafter and involving your contractor early.",
    heroImage: "/images/IMG_5776.jpeg",
    relatedServices: ["new-construction", "home-addition", "home-remodeling"],
    relatedCities: ["boston", "newton", "wellesley", "cambridge", "lowell", "nashua-nh"],
  },
];

// Now inject actual content functions — done via a separate assignment
// so that the content can reference JSX with imports.
// See blog-content.tsx for the actual article bodies.

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: BlogCategory): BlogArticle[] {
  return BLOG_ARTICLES.filter((a) => a.category === category);
}

export function getRelatedArticles(
  current: BlogArticle,
  limit = 3
): BlogArticle[] {
  return BLOG_ARTICLES.filter(
    (a) => a.slug !== current.slug && a.category === current.category
  ).slice(0, limit);
}
