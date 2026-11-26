import {
  Home,
  Warehouse,
  Bath,
  ChefHat,
  Hammer,
  ArrowDown,
  Building2,
  PlusCircle,
  Paintbrush,
  TreePine,
  DoorOpen,
  type LucideIcon,
} from "lucide-react";

export interface ServiceData {
  slug: string;
  title: string;
  shortTitle: string;
  icon: LucideIcon;
  description: string;
  heroTitle: string;
  heroSubtitle: string;
  features: string[];
  benefits: string[];
  process: { step: string; description: string }[];
  faqs: { q: string; a: string }[];
  /** English-only SEO title/description (≤60 / ≤155 chars). Falls back to "<title> in Greater Boston". */
  metaTitle?: string;
  metaDescription?: string;
  /** English-only local section shown under the hero. */
  intro?: {
    heading: string;
    paragraphs: string[];
    links?: { href: string; label: string }[];
  };
}

export const SERVICES: ServiceData[] = [
  {
    slug: "home-remodeling",
    title: "Home Remodeling",
    shortTitle: "Home Remodel",
    icon: Home,
    description:
      "Complete home remodeling services from design to completion. We transform outdated homes into modern living spaces while preserving what makes your house feel like home.",
    heroTitle: "COMPLETE HOME REMODELING",
    heroSubtitle:
      "Transform your entire home with a trusted contractor who does everything in-house. No subcontractors, no runarounds — just quality craftsmanship from start to finish.",
    features: [
      "Whole-home renovations",
      "Open floor plan conversions",
      "Structural modifications",
      "Electrical & plumbing upgrades",
      "Custom millwork & trim",
      "Energy efficiency improvements",
    ],
    benefits: [
      "Single point of contact for your entire project",
      "In-house crews — no scheduling delays",
      "25+ years of renovation expertise",
      "Licensed and fully insured",
      "Free detailed estimates",
      "On-time, on-budget delivery",
    ],
    process: [
      { step: "Free Consultation", description: "We visit your home, discuss your vision, and assess the scope of work." },
      { step: "Design & Estimate", description: "Detailed proposal with transparent pricing — no hidden fees." },
      { step: "Construction", description: "Our in-house crew handles everything from demo to finishing touches." },
      { step: "Final Walkthrough", description: "We walk through every detail together before final handoff." },
    ],
    faqs: [
      { q: "How long does a full home remodel take?", a: "Typical whole-home renovations take 8-16 weeks depending on scope. We provide a detailed timeline during the estimate phase." },
      { q: "Do you handle permits?", a: "Yes. We pull all necessary building permits and handle inspections — it's part of our service." },
      { q: "Can I live in my home during renovation?", a: "In many cases, yes. We phase work to minimize disruption and can advise on what makes sense for your project." },
    ],
  },
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    shortTitle: "Kitchens",
    icon: ChefHat,
    description:
      "Custom kitchen renovations that blend functionality with style. From cabinet installation to complete kitchen overhauls, we build kitchens that become the heart of your home.",
    heroTitle: "KITCHEN REMODELING EXPERTS",
    heroSubtitle:
      "Your kitchen is the most-used room in your home. We design and build kitchens that work as hard as you do — with premium materials, expert craftsmanship, and zero shortcuts.",
    features: [
      "Custom & semi-custom cabinetry",
      "Countertop installation (granite, quartz, marble)",
      "Kitchen island design & build",
      "Backsplash & tile work",
      "Plumbing & electrical updates",
      "Flooring installation",
    ],
    benefits: [
      "Complete kitchen renovation under one roof",
      "In-house crews for every trade",
      "3D kitchen design visualization",
      "Premium material sourcing",
      "25+ years of kitchen expertise",
      "Transparent pricing — no change-order surprises",
    ],
    process: [
      { step: "Kitchen Consultation", description: "We measure your space, discuss your cooking habits, and explore design options." },
      { step: "Design & Material Selection", description: "Choose cabinets, countertops, fixtures, and finishes with our guidance." },
      { step: "Build & Install", description: "Professional demolition, construction, and installation by our in-house team." },
      { step: "Quality Inspection", description: "Final walkthrough ensuring every detail meets our standards." },
    ],
    faqs: [
      { q: "How long does a kitchen remodel take?", a: "A typical kitchen renovation takes 4-8 weeks. We provide a specific timeline based on your project scope." },
      { q: "Can you work with my existing layout?", a: "Absolutely. We can refresh your kitchen within the existing footprint or redesign the layout entirely." },
      { q: "Do you supply materials or do I?", a: "We handle material sourcing and procurement, but we're happy to work with materials you've already purchased." },
    ],
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    shortTitle: "Bathrooms",
    icon: Bath,
    description:
      "Transform your bathroom into a spa-like retreat. From powder rooms to master bath renovations, we handle plumbing, tile, fixtures, and everything in between.",
    heroTitle: "BATHROOM REMODELING IN BOSTON",
    metaTitle: "Bathroom Remodeling in Boston, MA | Innovate Building",
    metaDescription:
      "Bathroom remodeling in Boston and Greater Boston: walk-in showers, tub-to-shower conversions, tile and vanities. Plumbing and permits handled.",
    heroSubtitle:
      "From outdated to outstanding. Our in-house team handles every aspect of your bathroom renovation — plumbing, tile, electrical, and finishing — with dedicated in-house teams.",
    features: [
      "Complete bathroom gut renovations",
      "Walk-in shower conversions",
      "Bathtub-to-shower conversions",
      "Custom tile & stonework",
      "Vanity & fixture installation",
      "Accessibility modifications",
    ],
    benefits: [
      "All trades handled in-house",
      "Waterproofing done right the first time",
      "Premium fixture & material options",
      "ADA-compliant designs available",
      "25+ years of bathroom renovation experience",
      "Clean, respectful work crews",
    ],
    process: [
      { step: "Bathroom Assessment", description: "We evaluate your space, plumbing, and ventilation to identify the best approach." },
      { step: "Design & Selections", description: "Pick your tile, fixtures, vanity, and finishes with expert guidance." },
      { step: "Renovation", description: "Complete tear-out and rebuild by our skilled in-house crews." },
      { step: "Reveal", description: "Final inspection and reveal of your new bathroom." },
    ],
    faqs: [
      { q: "How long does a bathroom remodel take?", a: "Most bathroom renovations take 2-4 weeks depending on scope and complexity." },
      { q: "Can you add a bathroom where there isn't one?", a: "Yes — we can add bathrooms in basements, under stairs, or convert closet spaces. We handle all the plumbing and structural work." },
      { q: "Do you do walk-in shower conversions?", a: "Yes, this is one of our most popular services. We remove the tub and build a custom tiled walk-in shower." },
      { q: "Do I need a permit to remodel a bathroom in Massachusetts?", a: "Usually, yes. Moving or adding plumbing needs a plumbing permit pulled by a licensed plumber, new circuits need an electrical permit, and changing walls or framing needs a building permit. A like-for-like swap of a vanity or toilet often does not. Your town's building department makes the final call, and we pull the permits on every job that needs them." },
      { q: "Do you remodel bathrooms outside Boston, like Chelmsford or Lowell?", a: "Yes. We work across Greater Boston, the Merrimack Valley (Chelmsford, Lowell, Billerica, Tewksbury and nearby towns) and Southern New Hampshire. Call or send photos of the bathroom for a free estimate." },
    ],
  },
  {
    slug: "roofing",
    title: "Roofing",
    shortTitle: "Roofing",
    icon: Hammer,
    description:
      "Professional roofing services including new installation, replacement, and repair. We use premium materials and stand behind our work with solid warranties.",
    heroTitle: "PROFESSIONAL ROOFING SERVICES",
    heroSubtitle:
      "Your roof protects everything underneath it. We install, repair, and replace roofs with premium materials, expert craftsmanship, and industry-leading warranties.",
    features: [
      "Complete roof replacement",
      "New roof installation",
      "Roof repair & leak fixes",
      "Asphalt shingle roofing",
      "Flat roof systems",
      "Gutter installation & repair",
    ],
    benefits: [
      "Licensed roofing contractor",
      "Premium material warranties",
      "In-house crews — dedicated roofing crew",
      "Emergency leak repair available",
      "Free roof inspections",
      "Clean job site — guaranteed",
    ],
    process: [
      { step: "Roof Inspection", description: "Free inspection to assess damage, wear, and remaining lifespan." },
      { step: "Estimate & Materials", description: "Transparent pricing with material options to fit your budget." },
      { step: "Installation", description: "Professional installation by our experienced roofing crew." },
      { step: "Final Inspection", description: "Quality check and cleanup — your yard will look better than before." },
    ],
    faqs: [
      { q: "How long does a roof replacement take?", a: "Most residential roof replacements are completed in 1-3 days, weather permitting." },
      { q: "Does insurance cover my roof?", a: "Storm damage is often covered. We can help you navigate the insurance claims process." },
      { q: "What roofing materials do you recommend?", a: "For New England, we typically recommend architectural asphalt shingles for their durability and value. We also install metal and flat roof systems." },
    ],
  },
  {
    slug: "basement-renovation",
    title: "Basement Finishing & Renovation",
    shortTitle: "Basements",
    icon: ArrowDown,
    description:
      "Unlock your home's hidden potential. We transform unfinished basements into beautiful living spaces — home offices, gyms, entertainment rooms, or extra bedrooms.",
    heroTitle: "BASEMENT REMODELING & FINISHING IN BOSTON",
    metaTitle: "Basement Remodeling in Boston, MA | Innovate Building",
    metaDescription:
      "Basement remodeling and finishing in Boston and Greater Boston: moisture control first, then egress, ceiling height, baths, permits and the full build-out.",
    intro: {
      heading: "Basement remodeling in Boston-area homes",
      paragraphs: [
        "Most basements around Boston were never meant to be lived in. Older houses in Dorchester, Somerville or Medford often sit on fieldstone or brick foundations that let water through every spring. Newer poured-concrete basements are drier but still sweat in July. So every basement remodel we do starts with water: where it gets in, where it can drain, and whether the space needs an interior drain and sump pump before a single stud goes up.",
        "The next questions are headroom and exits. Ducts, beams and the main drain line usually hang lower than people expect, and a room you plan to call a bedroom needs an egress window or door that meets code. We measure those on the first visit, so you know early whether the layout you want will pass inspection or needs a soffit, a re-routed duct or a new window well.",
        "After that it is a normal remodel done in the right order: permits, framing with moisture-tolerant materials, electrical, plumbing for a bathroom or wet bar, insulation, inspections, drywall and finishes. We handle the whole sequence, including the permit and the final sign-off from your building department.",
      ],
      links: [
        { href: "/blog/basement-egress-window-ceiling-height-massachusetts", label: "Basement bedroom rules in Massachusetts: egress windows and ceiling height" },
        { href: "/blog/basement-finishing-boston-complete-guide", label: "Basement finishing in Boston: costs, moisture and layouts" },
      ],
    },
    heroSubtitle:
      "Your basement is the easiest way to add livable square footage without an addition. We handle waterproofing, framing, electrical, plumbing, and finishing — all in-house.",
    features: [
      "Complete basement finishing",
      "Waterproofing & moisture control",
      "Egress window installation",
      "Bathroom additions",
      "Home theater / media rooms",
      "Home office buildouts",
    ],
    benefits: [
      "Adds significant home value",
      "Complete waterproofing before finishing",
      "All trades handled in-house",
      "Code-compliant egress windows",
      "25+ years of basement experience",
      "Free moisture assessment included",
    ],
    process: [
      { step: "Moisture Assessment", description: "We check for water issues before anything else — dry basement first, finishing second." },
      { step: "Design & Layout", description: "Plan your new space — bedrooms, bathroom, entertainment, office, or all of the above." },
      { step: "Build Out", description: "Framing, electrical, plumbing, insulation, drywall, and finishing by our crew." },
      { step: "Completion", description: "Final walkthrough of your brand-new living space." },
    ],
    faqs: [
      { q: "How much does it cost to finish a basement?", a: "Costs vary by size and scope. A basic finish might start around $30-50/sq ft, while higher-end finishes with bathrooms run $60-100+/sq ft. We provide free detailed estimates." },
      { q: "Does a finished basement add home value?", a: "Yes — a finished basement typically recoups 70-75% of costs at resale and adds significant livable space." },
      { q: "What about moisture issues?", a: "We always assess and address moisture before finishing. Waterproofing is step one — we won't finish a wet basement." },
      { q: "Do I need a permit to remodel a basement in Boston?", a: "Yes. Finishing or remodeling a basement in Boston (and in almost every Massachusetts town) needs a building permit, plus electrical and plumbing permits for new circuits or a bathroom. Inspections happen at rough framing, rough electrical and plumbing, insulation and final. We pull the permits and meet the inspectors." },
      { q: "Can I put a legal bedroom in my basement?", a: "Often, yes, if the room has an emergency escape opening (an egress window or a door to the outside), enough ceiling height and working smoke and CO alarms. Your local building department has the final word on the exact sizes, so we confirm them before design." },
      { q: "My basement ceiling is low. Can it still be finished?", a: "Usually. We can box ducts and pipes into soffits, re-route some runs, or use a thinner ceiling. Lowering the floor (underpinning) is possible but expensive, so we look at every cheaper option first and tell you plainly if the space will not meet the height rules for a habitable room." },
    ],
  },
  {
    slug: "new-construction",
    title: "New Home Construction",
    shortTitle: "New Construction",
    icon: Building2,
    description:
      "Build your dream home from the ground up. Full-service new construction with in-house crews, transparent pricing, and 25+ years of building expertise.",
    heroTitle: "NEW HOME CONSTRUCTION",
    heroSubtitle:
      "Building a new home is the biggest investment most people make. We take that seriously — with in-house crews, transparent budgets, and a contractor who's been building homes for 25+ years.",
    features: [
      "Custom home building",
      "Spec home construction",
      "Foundation to finish",
      "Energy-efficient construction",
      "Multi-family development",
      "Permit & planning coordination",
    ],
    benefits: [
      "Daniel & Mendes personally oversee every build",
      "Experienced in-house crews",
      "Transparent budgeting with no surprises",
      "25+ years of new construction experience",
      "Energy-efficient building practices",
      "Full warranty on craftsmanship",
    ],
    process: [
      { step: "Planning & Design", description: "Work with your architect or use our referral network to finalize plans." },
      { step: "Permits & Site Prep", description: "We handle permits, excavation, and foundation work." },
      { step: "Construction", description: "Framing through finishing — all managed and executed by our team." },
      { step: "Final Walkthrough", description: "Punch list, inspections, and certificate of occupancy." },
    ],
    faqs: [
      { q: "How long does it take to build a new home?", a: "Typical new construction takes 6-12 months from breaking ground to move-in, depending on size and complexity." },
      { q: "Do you provide architectural plans?", a: "We work with trusted architects and can connect you with one. We can also build from plans you already have." },
      { q: "What areas do you build in?", a: "We build throughout Greater Boston and Southern New Hampshire. Some areas have specific zoning requirements we can help navigate." },
    ],
  },
  {
    slug: "home-addition",
    title: "Home Additions",
    shortTitle: "Additions",
    icon: PlusCircle,
    description:
      "Expand your living space with a professionally built home addition. Second floors, in-law suites, bump-outs, and garage conversions — all done in-house.",
    heroTitle: "HOME ADDITIONS IN BOSTON & GREATER BOSTON",
    metaTitle: "Home Addition Contractor in Boston | Innovate Building",
    metaDescription:
      "Home additions in Boston and Greater Boston: second stories, bump-outs, in-law suites and dormers. Zoning, engineering, permits and the build.",
    intro: {
      heading: "Building an addition on a Boston-area lot",
      paragraphs: [
        "In Boston and the inner suburbs the first limit on an addition is usually the lot, not the budget. Setbacks, lot coverage, height limits and floor-area rules decide whether you can go out, so many projects end up going up instead: a second story, a full dormer, or an addition over an existing garage. We check your zoning before anyone draws, because a plan that needs a variance can add months.",
        "The second limit is the house you already have. An older colonial or triple-decker may need new footings, a beefed-up first floor or upgraded electrical service before it can carry more house. Foundations for a new addition go below the frost line, which is why ground work is best started before the hard freeze or after the thaw.",
        "We coordinate the architect or designer and the structural engineer, file the permits, and build the addition with matching siding, trim and rooflines so it reads as part of the original house.",
      ],
      links: [
        { href: "/blog/home-addition-cost-boston-2026", label: "How much a home addition costs in Boston" },
        { href: "/blog/home-addition-vs-moving-boston", label: "Home addition vs. moving in Boston" },
        { href: "/blog/attic-conversion-massachusetts", label: "Attic conversions: the addition you already have" },
      ],
    },
    heroSubtitle:
      "Love your neighborhood but need more space? A home addition is the smart alternative to moving. We build additions that look like they were always part of your home.",
    features: [
      "Second-story additions",
      "In-law / accessory dwelling units",
      "Room additions & bump-outs",
      "Garage conversions",
      "Sunroom additions",
      "Mudroom & entryway additions",
    ],
    benefits: [
      "Seamless integration with existing home",
      "Structural engineering coordination",
      "All permits and inspections handled",
      "In-house framing, electrical, plumbing",
      "Adds significant property value",
      "25+ years of addition experience",
    ],
    process: [
      { step: "Feasibility Assessment", description: "We evaluate your property, setbacks, and structural capacity." },
      { step: "Design & Engineering", description: "Architectural plans, structural engineering, and permit applications." },
      { step: "Construction", description: "Foundation, framing, and full buildout by our in-house crews." },
      { step: "Integration & Finish", description: "Seamless connection to your existing home with matching finishes." },
    ],
    faqs: [
      { q: "Do I need special permits for an addition?", a: "Yes — additions require building permits and often zoning review. We handle the entire permitting process." },
      { q: "Will an addition match my existing home?", a: "Absolutely. We carefully match siding, roofing, and architectural details so the addition looks original." },
      { q: "How much does a home addition cost?", a: "Costs vary significantly by type and size. A basic bump-out might be $50-80K while a second-story addition can be $150-300K+. We provide detailed free estimates." },
      { q: "Can we live in the house during an addition?", a: "For most bump-outs and rear additions, yes. The new space is built and closed in before we open the wall to the existing house. Second-story additions are harder because the roof comes off, so some families move out for part of the job. We plan that with you before work starts." },
      { q: "How long does a home addition take in Greater Boston?", a: "Design, engineering and permits often take two to four months, longer if zoning relief is needed. Construction for a typical single-room or bump-out addition runs about three to five months, and a second story takes longer." },
    ],
  },
  {
    slug: "siding",
    title: "Siding & Exterior",
    shortTitle: "Siding",
    icon: Paintbrush,
    description:
      "Protect and beautify your home with professional siding installation. Vinyl, fiber cement, and wood siding installed by experienced in-house crews.",
    heroTitle: "JAMES HARDIE, FIBER CEMENT & VINYL SIDING IN BOSTON",
    metaTitle: "James Hardie Siding Contractor in Boston | Innovate Building",
    metaDescription:
      "Fiber cement (including James Hardie) and vinyl siding replacement in Boston and Greater Boston. Trim and flashing done right. Free estimates.",
    intro: {
      heading: "Siding replacement for New England weather",
      paragraphs: [
        "Siding in Massachusetts takes freeze-thaw cycles, wind-driven rain off the coast and a lot of sun on the south walls. Most siding failures we see are not the boards themselves but what is behind them: missing flashing over windows, no gap at the bottom of the wall, or old sheathing that has been wet for years. A siding job is the one chance to fix those, so we strip, inspect and repair the wall before new siding goes on.",
        "We install fiber cement siding, including James Hardie, and vinyl and insulated vinyl. Fiber cement holds paint well, does not melt from a grill or a neighbor's reflective windows and has the look of painted wood. Vinyl costs less and never needs paint. We walk you through both on your own house, with your trim details and budget in front of us.",
      ],
      links: [
        { href: "/blog/fiber-cement-vs-vinyl-siding-new-england", label: "Fiber cement vs. vinyl siding for New England homes" },
        { href: "/blog/siding-replacement-guide-massachusetts", label: "Siding replacement in Massachusetts: materials, costs and timing" },
      ],
    },
    heroSubtitle:
      "Your home's exterior is its first impression and its first defense against New England weather. We install premium siding that looks great and lasts decades.",
    features: [
      "Vinyl siding installation",
      "James Hardie fiber cement siding",
      "Cedar & wood siding",
      "Exterior trim & fascia",
      "Soffit & ventilation",
      "Exterior painting",
    ],
    benefits: [
      "Premium brand-name materials",
      "Manufacturer-certified installation",
      "Improves energy efficiency",
      "Boosts curb appeal and home value",
      "Weather-resistant for New England",
      "In-house installation crews",
    ],
    process: [
      { step: "Exterior Assessment", description: "We inspect your current siding, sheathing, and insulation." },
      { step: "Material Selection", description: "Choose from vinyl, fiber cement, or wood — with color samples." },
      { step: "Installation", description: "Professional removal and installation by our experienced crew." },
      { step: "Final Inspection", description: "Quality check of every seam, corner, and trim piece." },
    ],
    faqs: [
      { q: "What siding material is best?", a: "For most Greater Boston homes, we recommend James Hardie fiber cement for durability and curb appeal, or vinyl for budget-friendly performance." },
      { q: "How long does siding last?", a: "Vinyl siding lasts 20-40 years, fiber cement 30-50 years, and properly maintained wood can last decades." },
      { q: "Can you add insulation under new siding?", a: "Yes — we often add rigid foam insulation when re-siding, which can significantly improve your home's energy efficiency." },
      { q: "Do you offer free siding estimates in Boston?", a: "Yes. We come out, measure the house, look at the trim and the condition of the wall, and give you a free written estimate for fiber cement, James Hardie or vinyl siding. You can also call or send photos to get started." },
      { q: "Do I need a permit to replace siding in Massachusetts?", a: "In most Massachusetts towns, yes. Re-siding is usually a building permit, and the contractor pulling it must be registered for home improvement work. Homes in historic districts may also need approval for the material and look. We check with your town and file the permit." },
    ],
  },
  {
    slug: "decks-outdoor",
    title: "Decks & Outdoor Living",
    shortTitle: "Decks",
    icon: TreePine,
    description:
      "Custom deck building and outdoor living spaces. Composite, pressure-treated, and hardwood decks built to enjoy New England summers.",
    heroTitle: "CUSTOM DECKS & OUTDOOR LIVING",
    heroSubtitle:
      "Extend your living space outdoors with a custom-built deck, patio, or outdoor kitchen. We build outdoor spaces that stand up to New England weather and look great for years.",
    features: [
      "Composite decking (Trex, TimberTech)",
      "Pressure-treated wood decks",
      "Multi-level deck designs",
      "Pergolas & covered structures",
      "Outdoor kitchens",
      "Deck repair & restoration",
    ],
    benefits: [
      "Custom designs for your property",
      "Premium composite materials available",
      "Built to code with proper footings",
      "In-house construction crews",
      "Extends your living space",
      "Increases property value",
    ],
    process: [
      { step: "Site Evaluation", description: "We assess your yard, grade, and the best orientation for your deck." },
      { step: "Design & Materials", description: "Choose your layout, material, railing style, and extras." },
      { step: "Construction", description: "Footings, framing, decking, and railing installed by our crew." },
      { step: "Enjoy", description: "Final inspection and your first barbecue on the new deck." },
    ],
    faqs: [
      { q: "Composite vs. wood — what's better?", a: "Composite costs more upfront but requires virtually no maintenance. Wood is more affordable but needs staining every 2-3 years. Both are great options." },
      { q: "Do I need a permit for a deck?", a: "In most Massachusetts towns, yes. We handle the full permit process." },
      { q: "How long does deck construction take?", a: "Most decks are completed in 1-2 weeks from the start of construction." },
    ],
  },
  {
    slug: "windows-doors",
    title: "Windows & Doors",
    shortTitle: "Windows",
    icon: DoorOpen,
    description:
      "Energy-efficient window and door replacement. Reduce energy bills and improve comfort with professionally installed windows and entry doors.",
    heroTitle: "WINDOW & DOOR REPLACEMENT",
    heroSubtitle:
      "Old, drafty windows and doors waste energy and money. We install premium replacement windows and doors that keep your home comfortable year-round.",
    features: [
      "Full window replacement",
      "Entry door installation",
      "Sliding door replacement",
      "Storm doors & windows",
      "Bay & bow windows",
      "Energy-efficient upgrades",
    ],
    benefits: [
      "Lower energy bills immediately",
      "Premium brand windows (Anderson, Pella, Marvin)",
      "Professional, leak-free installation",
      "Improved home security",
      "Noise reduction",
      "In-house installation crews",
    ],
    process: [
      { step: "Window Assessment", description: "We measure every opening and assess your current windows' condition." },
      { step: "Product Selection", description: "Choose from top brands with various style and efficiency options." },
      { step: "Installation", description: "Expert installation with proper flashing, insulation, and trim." },
      { step: "Quality Check", description: "We verify every window operates smoothly, locks properly, and is sealed tight." },
    ],
    faqs: [
      { q: "How much do replacement windows cost?", a: "Window costs vary by size, style, and brand — typically $400-1,200 per window installed. We provide free detailed estimates." },
      { q: "Will new windows really save on energy?", a: "Yes — Energy Star windows can reduce energy bills by 7-15% compared to single-pane windows." },
      { q: "How long does window replacement take?", a: "Most homes are completed in 1-2 days. Each window swap takes about 30-45 minutes." },
    ],
  },
  {
    slug: "adu-construction",
    title: "ADU Construction",
    shortTitle: "ADU Builds",
    icon: Warehouse,
    description:
      "Design-build accessory dwelling units across Greater Boston. Massachusetts now allows ADUs up to 900 sq ft by right on single-family lots — we handle feasibility, design, permits, and construction start to finish.",
    heroTitle: "ADU CONTRACTORS IN BOSTON & MASSACHUSETTS",
    metaTitle: "ADU Contractors in Boston, MA | Innovate Building",
    metaDescription:
      "ADU design and construction in Boston and Greater Boston: feasibility, permits and the build for backyard cottages and garage or basement units.",
    heroSubtitle:
      "Massachusetts changed the rules — you can now build an accessory dwelling unit on your property by right, no special permit needed. From backyard cottages to garage conversions and in-law suites, we design, permit, and build rental-ready ADUs.",
    features: [
      "Free ADU feasibility & zoning review",
      "Detached backyard cottages",
      "Garage-to-ADU conversions",
      "Basement & attic ADUs",
      "Above-garage apartments",
      "Design, permitting & construction — one contract",
    ],
    benefits: [
      "By-right approval — no variance, no zoning battles",
      "Rental income potential of $2,000–$3,000/month",
      "Turnkey delivery: design through certificate of occupancy",
      "25+ years building in Greater Boston",
      "Licensed (MA CSL) and fully insured",
      "Transparent fixed-price proposals",
    ],
    process: [
      { step: "Feasibility Review", description: "We check your lot, zoning dimensional rules, utilities, and septic capacity — and tell you exactly what you can build." },
      { step: "Design & Permits", description: "Architectural plans sized to the 900 sq ft / 50% rule, submitted for a standard building permit. No special permit required." },
      { step: "Construction", description: "Foundation to finishes with our own crews — site work, utilities, framing, and interior build-out." },
      { step: "Rental-Ready Handoff", description: "Final inspections, certificate of occupancy, and a unit ready for family or tenants." },
    ],
    faqs: [
      { q: "Can I really build an ADU without a special permit in Massachusetts?", a: "Yes. Since February 2025, state law allows one ADU up to 900 sq ft (or 50% of your home's floor area, whichever is smaller) by right on any single-family lot. You still need a standard building permit, but towns can no longer require a variance or special permit for a conforming ADU." },
      { q: "How much does an ADU cost to build?", a: "In Greater Boston: basement conversions typically run $80K–$150K, garage conversions $120K–$220K, and detached new-construction ADUs $250K–$500K+ depending on size, site conditions, and finishes. We provide a fixed-price proposal after a feasibility visit." },
      { q: "Can I rent out my ADU?", a: "Yes — long-term rentals are allowed, and towns cannot require you to live on the property. Short-term rentals under 31 days are not permitted under the state ADU law." },
      { q: "Do I need extra parking for an ADU?", a: "Towns may require at most one additional space — and none at all if your property is within a half mile of public transit." },
      { q: "What if my home is on a septic system?", a: "Title 5 capacity is based on bedroom count. We evaluate your system during feasibility; some projects need a septic upgrade, which we price up front — no surprises mid-project." },
      { q: "How long does an ADU project take?", a: "Design and permitting typically take 6–10 weeks, and construction 3–6 months depending on the type — garage and basement conversions are fastest, detached cottages take longest." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
