// Corporate data, product portfolio, service ecosystem, and legal information for TRIUMVIRATE MARKETING LLP

export const COMPANY_INFO = {
  name: "TRIUMVIRATE MARKETING LLP",
  shortName: "Triumvirate",
  llpin: "ACX-0768",
  tagline: "End-to-End Business Launch & Water Brand Development",
  address: {
    line1: "B No. 9/374A, Arattupuzha",
    landmark: "Opposite Dhanalaxmi Bank",
    city: "Thrissur",
    state: "Kerala",
    pincode: "680562",
    country: "India",
    fullAddress: "B No. 9/374A, Arattupuzha, Opposite Dhanalaxmi Bank, Thrissur, Kerala – 680562, India."
  },
  contact: {
    phones: ["+91 98464 42012", "+91 99475 31100"],
    primaryPhone: "+91 98464 42012",
    secondaryPhone: "+91 99475 31100",
    email: "info@triumviratellp.com",
    website: "www.triumviratellp.com"
  },
  positioning: "Triumvirate is an end-to-end business-launch and brand-development partner that coordinates every critical milestone—from concept, brand identity, and packaging to production coordination, regulatory pathways, marketing, dealership building, and distribution.",
};

export const NAVIGATION_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Solutions",
    path: "/solutions",
    children: [
      { label: "Overview", path: "/solutions", desc: "Complete turnkey business incubation ecosystem" },
      { label: "Brand Launch", path: "/solutions/brand-launch", desc: "Turnkey launch program for aspiring water brand owners" },
      { label: "Brand Development", path: "/solutions/brand-development", desc: "Naming, positioning, visual identity & brand guidelines" },
      { label: "Product & Packaging", path: "/solutions/product-development", desc: "Bottle sourcing, label engineering & SKU planning" },
      { label: "Marketing & Sales", path: "/solutions/marketing-sales", desc: "Go-to-market execution, retail positioning & retail pull" },
      { label: "Distribution Support", path: "/distribution", desc: "Territory development, dealer networks & supply channels" }
    ]
  },
  {
    label: "Products",
    path: "/products",
    children: [
      { label: "All Products", path: "/products", desc: "Complete beverage & water portfolio" },
      { label: "Packaged Drinking Water", path: "/products/drinking-water", desc: "Multi-stage purified premium hydration" },
      { label: "Added Mineral Water", path: "/products/added-mineral-water", desc: "Enriched essential mineral balance" },
      { label: "Carbonated Soda", path: "/products/soda", desc: "Crisp sparkling club soda for everyday refreshment" },
      { label: "20L Bulk Water Jars", path: "/products/20l-water-jars", desc: "Commercial & residential bulk refill solutions" },
      { label: "Sparkling Water", path: "/products/sparkling-water", desc: "Upcoming premium effervescent dining beverage" },
      { label: "Alkaline Water", path: "/products/alkaline-water", desc: "Upcoming balanced pH enhanced hydration" }
    ]
  },
  // { label: "How It Works", path: "/solutions/brand-launch" },
  {
    label: "Business",
    path: "/business-opportunity",
    children: [
      { label: "Start Your Brand", path: "/start-your-brand", desc: "Custom brand launch incubation program" },
      { label: "Business Opportunity", path: "/business-opportunity", desc: "Packaged drinking water industry business dynamics" },
      { label: "Dealership Opportunities", path: "/dealership", desc: "Local territory dealership partnership" },
      { label: "Distributor Network", path: "/distributor", desc: "Regional supply chain & distribution hub network" }
    ]
  },
  { label: "Dealership", path: "/dealership" },
  // { label: "Resources", path: "/resources" },
  { label: "FAQ", path: "/faq" },
  { label: "Contact", path: "/contact" }
];

export const PRODUCTS_CATALOG = [
  {
    id: "drinking-water",
    name: "Packaged Drinking Water",
    category: "Core Commercial Range",
    status: "available",
    statusLabel: "Available Portfolio",
    headline: "Pure, pristine hydration processed with precision multi-stage purification.",
    formats: ["250ml", "300ml", "500ml", "1000ml (1L)", "2000ml (2L)"],
    positioning: "The foundational volume driver for retail, hospitality, institutions, and everyday consumer reach.",
    description: "Our packaged drinking water vertical adheres to stringent quality parameters, ensuring clean taste, microbiological safety, and balanced mineral content. Available in ergonomic bottle designs optimized for retail shelf appeal and high-speed filling.",
    keyPoints: [
      "Multi-stage purification including reverse osmosis and micron filtration",
      "Ozonation & UV disinfection for microbiological integrity",
      "Ergonomic PET bottle designs with tamper-evident caps",
      "Customizable label surfaces for private label and brand incubation",
      "Strict batch testing and quality compliance monitoring"
    ],
    path: "/products/drinking-water",
    image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "added-mineral-water",
    name: "Added Mineral Water",
    category: "Enhanced Hydration",
    status: "available",
    statusLabel: "Available Portfolio",
    headline: "Precisely enriched with vital minerals for refined taste and vital balance.",
    formats: ["500ml", "1000ml (1L)", "Premium Glass 750ml"],
    positioning: "Targeted at premium dining, fitness centers, executive hospitality, and discerning urban consumers.",
    description: "Formulated by reintroducing balanced concentrations of essential minerals such as Magnesium and Potassium into purified water, delivering a smooth palate feel and superior hydration experience.",
    keyPoints: [
      "Optimized TDS balance for crisp, natural mouthfeel",
      "Controlled infusion of food-grade essential minerals",
      "High-clarity premium PET or flint glass container options",
      "Differentiated market positioning for margin enhancement",
      "Customizable mineral profile tailoring for institutional clients"
    ],
    path: "/products/added-mineral-water",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "soda",
    name: "Carbonated Club Soda",
    category: "Carbonated Beverages",
    status: "available",
    statusLabel: "Available Portfolio",
    headline: "High-fizz, extra-crisp carbonated soda engineered for mixers and refreshing thirst relief.",
    formats: ["300ml Glass", "600ml PET", "750ml PET"],
    positioning: "High-velocity FMCG beverage for restaurants, lounges, retail stores, and family events.",
    description: "Bottled under optimal carbonation pressure to retain sparkling effervescence for long durations. Engineered with a neutral, crisp palate that complements beverages or stands alone as an intensely refreshing drink.",
    keyPoints: [
      "High gas volume retention for prolonged fizz after opening",
      "Zero sugar, zero calorie formulation",
      "Pressure-resistant packaging with secure pressure caps",
      "Extensive retail and on-premise HoReCa demand",
      "Platform ready for future flavored soda extensions"
    ],
    path: "/products/soda",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "20l-water-jars",
    name: "20L Bulk Water Jars",
    category: "Bulk Institutional & Home",
    status: "available",
    statusLabel: "Available Portfolio",
    headline: "Reliable bulk hydration infrastructure for corporate offices, institutions, and households.",
    formats: ["20 Litre Food-Grade Polycarbonate / Heavy PET Jars"],
    positioning: "Recurring revenue model built on daily route delivery, bottle deposits, and recurring consumption cycles.",
    description: "The 20-litre water jar vertical represents steady, predictable demand with local route delivery dynamics. Packaged in sanitized, heavy-duty food-grade containers with tamper-proof single-use tear caps.",
    keyPoints: [
      "Rigid food-grade BPA-safe container construction",
      "Automatic multi-stage inner/outer jar sanitization cycle",
      "Tamper-evident hygiene seal with dust caps",
      "Route delivery and dealership business model compatibility",
      "High customer retention and consistent monthly cash flow"
    ],
    path: "/products/20l-water-jars",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "sparkling-water",
    name: "Triumvirate Sparkling Water",
    category: "Upcoming Premium Can (330ml)",
    status: "upcoming",
    statusLabel: "Upcoming Launch",
    headline: "Pure & Refreshing naturally sparkling water crafted to elevate every sip.",
    formats: ["330ml Sleek Aluminium Can"],
    positioning: "A revitalizing effervescent dining and lifestyle drink packaged in eco-friendly sleek cans.",
    description: "An upcoming premium product line combining micro-bubble natural effervescence with pure mineral characteristics. Packaged in sleek 330ml emerald-green aluminium cans designed for fine dining, nightlife, and lifestyle retail.",
    keyPoints: [
      "Pure, refreshing & revitalizing naturally sparkling water",
      "Elevate every sip with fine micro-bubbles",
      "Eco-friendly 330ml infinitely recyclable aluminium can",
      "Zero sugar, zero calories, pure mountain crispness",
      "Perfect dining companion and sophisticated non-alcoholic refresher"
    ],
    path: "/products/sparkling-water",
    image: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "alkaline-water",
    name: "Triumvirate Alkaline Water (pH 8.5+)",
    category: "Upcoming Wellness Can (330ml)",
    status: "upcoming",
    statusLabel: "Upcoming Launch",
    headline: "Ionized alkaline water with pH 8.5+ and balanced electrolytes for superior hydration.",
    formats: ["330ml Sleek Aluminium Can"],
    positioning: "A curated premium functional hydration beverage catering to active fitness and everyday vitality.",
    description: "Formulated with an ionized alkaline pH of 8.5+ and infused with vital electrolytes. Delivers optimal cellular hydration, balances body pH, boosts daily energy, and supports overall wellness in a sleek 330ml matte white and glacier blue can.",
    keyPoints: [
      "pH 8.5+ Ionized Alkaline formulation",
      "Enriched with vital electrolytes for rapid hydration",
      "Balances body pH and supports everyday vitality & wellness",
      "Infinitely recyclable 330ml sleek can packaging",
      "Smooth, clean mouthfeel with zero lingering aftertaste"
    ],
    path: "/products/alkaline-water",
    image: "https://images.unsplash.com/photo-1550572017-edd951aa8f72?auto=format&fit=crop&w=900&q=80"
  }
];

export const PROJECT_INVESTMENT_DATA = {
  title: "TRIUMVIRATE ADDED MINERAL WATER",
  subtitle: "Pure Water. Pure Trust.",
  headline: "Investment Opportunity & Project Overview",
  tagline: "A modern, scalable and profitable business opportunity in the growing packaged water industry.",
  totalInvestment: "₹10.10 Crore",
  totalInvestmentNumber: 101000000,
  buyBackGuarantee: "100% Buy Back Guarantee",
  investmentBreakup: [
    { particular: "Land", amount: "Available / Prime", displayAmount: "★★★★" },
    { particular: "NOC & Statutory Documentation", amount: "₹10,00,000", value: 1000000 },
    { particular: "Factory Construction & Civil Infrastructure", amount: "₹1,00,00,000", value: 10000000 },
    { particular: "Electrical Infrastructure & Transformer", amount: "₹1,00,00,000", value: 10000000 },
    { particular: "High-Tech Machinery & Automated Production Line", amount: "₹6,00,00,000", value: 60000000 },
    { particular: "Distribution Vehicles (2 Nos.)", amount: "₹1,00,00,000", value: 10000000 },
    { particular: "Working Capital Reserve", amount: "₹1,00,00,000", value: 10000000 }
  ],
  productionCapacity8Hours: [
    { product: "Soda Bottles (Fizz)", capacity: "4,500 Boxes", icon: "soda" },
    { product: "Drinking Water PET Bottles", capacity: "450 Boxes", icon: "water" },
    { product: "20 Litre Bulk Water Jars", capacity: "2,000 Jars", icon: "jar" }
  ],
  estimatedEarningsPerDay: [
    { product: "Drinking Water", dailyEarnings: "₹67,500", rawVal: 67500 },
    { product: "Soda Bottles", dailyEarnings: "₹11,250", rawVal: 11250 },
    { product: "20L Bulk Water Jars", dailyEarnings: "₹20,000", rawVal: 20000 },
    { product: "TOTAL PER DAY", dailyEarnings: "₹98,750", rawVal: 98750, isTotal: true }
  ],
  businessProjection: {
    daily: "₹98,750",
    monthly24Days: "₹23,70,000",
    annual: "₹2,84,40,000"
  },
  whyInvest: [
    "Growing structural demand for hygienic packaged water & soda beverages",
    "Modern multi-barrier purification & fully automated bottling technology",
    "High-quality products with scalable multi-SKU production capacity",
    "Strong business growth potential with protected regional distribution",
    "Sustainable long-term investment opportunity backed by 100% Buy Back Guarantee"
  ]
};

export const TURNKEY_SERVICES = [
  {
    number: "01",
    id: "concept-planning",
    title: "Business Concept & Feasibility",
    tag: "Milestone 1",
    desc: "Assessing regional market opportunities, consumer price elasticity, distribution radius, and capital allocation to structure a viable business roadmap.",
    deliverables: ["Market feasibility review", "Capex & Opex modeling", "SKU volume strategy", "Territory demand mapping"]
  },
  {
    number: "02",
    id: "brand-strategy",
    title: "Brand Strategy & Positioning",
    tag: "Milestone 2",
    desc: "Crafting a distinctive market narrative, identifying your core target demographic, and establishing pricing tiers that stand apart from legacy commodities.",
    deliverables: ["Brand architecture", "Value proposition matrix", "Competitive benchmarking", "Tier pricing strategy"]
  },
  {
    number: "03",
    id: "naming-identity",
    title: "Brand Naming & Visual Identity",
    tag: "Milestone 3",
    desc: "Developing memorable, legally clearable brand names, bespoke logomarks, typography systems, color theory, and comprehensive brand stylebooks.",
    deliverables: ["Brand name discovery", "Trademark availability audit", "Full corporate identity manual", "Vector assets & type hierarchy"]
  },
  {
    number: "04",
    id: "product-packaging",
    title: "Bottle Selection & Label Engineering",
    tag: "Milestone 4",
    desc: "Matching preforms, bottle shapes, neck finishes, cap specifications, and high-impact label substrates for maximum visual presence on retail shelves.",
    deliverables: ["PET/Glass bottle mould selection", "BOPP / Shrink sleeve label design", "Corrugated carton packaging specs", "Barcode & QR integration"]
  },
  {
    number: "05",
    id: "production-coordination",
    title: "Bottling & Production Coordination",
    tag: "Milestone 5",
    desc: "Aligning your brand with certified bottling facilities and production lines, orchestrating batch runs, quality controls, and packaging protocols.",
    deliverables: ["Bottling partner alignment", "Quality control parameter setup", "Batch testing protocols", "Production scheduling"]
  },
  {
    number: "06",
    id: "regulatory-compliance",
    title: "Regulatory & Compliance Coordination",
    tag: "Milestone 6",
    desc: "Navigating mandatory statutory standards, FSSAI labeling mandates, Bureau of Indian Standards (BIS) specifications, and batch traceability requirements.",
    deliverables: ["Statutory label text verification", "Mandatory disclaimer checks", "FSSAI license coordination guidance", "Traceability code standards"]
  },
  {
    number: "07",
    id: "marketing-sales",
    title: "Marketing Strategy & Go-To-Market",
    tag: "Milestone 7",
    desc: "Formulating retail launch campaigns, point-of-sale branding materials, distributor presentation kits, and targeted local promotion strategies.",
    deliverables: ["Dealer pitch decks", "POSM & retail banners", "B2B sample launch kits", "Digital brand launch collateral"]
  },
  {
    number: "08",
    id: "distribution-dealership",
    title: "Dealer & Distribution Network Building",
    tag: "Milestone 8",
    desc: "Structuring dealer territory agreements, distributor margin frameworks, route-to-market planning, and logistics support channels for regional scale.",
    deliverables: ["Distributor margin structures", "Territory exclusivity frameworks", "Order management guidelines", "Secondary sales support mechanisms"]
  },
  {
    number: "09",
    id: "ongoing-growth",
    title: "Ongoing Brand Growth & Product Expansion",
    tag: "Milestone 9",
    desc: "Continuous advisory on SKU line extensions (e.g. Club Soda, Flavored Variants), volume scaling, cost optimization, and geographic market expansion.",
    deliverables: ["SKU extension planning", "Unit economics optimization", "Regional expansion roadmap", "Long-term brand equity monitoring"]
  }
];

export const LAUNCH_JOURNEY_STEPS = [
  {
    step: "Step 01",
    title: "Discovery & Business Planning",
    duration: "Week 1 - 2",
    desc: "Initial consultation to understand your vision, territory focus, investment readiness, and desired product formats (drinking water, soda, bulk jars).",
    deliverables: "Product portfolio blueprint, business framework, timeline schedule."
  },
  {
    step: "Step 02",
    title: "Brand Creation & Visual Strategy",
    duration: "Week 3 - 4",
    desc: "Development of unique brand name options, logo design, visual style guide, label packaging concepts, and legal availability review.",
    deliverables: "Final brand manual, 3D bottle visualizations, label mechanical artworks."
  },
  {
    step: "Step 03",
    title: "Packaging Procurement & Specs",
    duration: "Week 5 - 6",
    desc: "Selection of bottle moulds, preform grammage, caps, label printing techniques (BOPP, Metallic, Shrink), and secondary corrugated boxes.",
    deliverables: "Packaging specifications, print proofs, vendor coordination."
  },
  {
    step: "Step 04",
    title: "Production & Bottling Setup",
    duration: "Week 7 - 8",
    desc: "Coordinating with bottling lines for initial pilot test runs, water purification balance, carbonation trials, and rigorous quality check inspections.",
    deliverables: "Pilot sample verification, production schedule, quality certification review."
  },
  {
    step: "Step 05",
    title: "Sales Collateral & Launch Setup",
    duration: "Week 9 - 10",
    desc: "Creating distributor catalogs, dealer margin schemes, point-of-sale displays, and retail introduction kits to secure pre-orders.",
    deliverables: "Distributor presentation kits, retail stands, launch marketing assets."
  },
  {
    step: "Step 06",
    title: "Market Dispatch & First Batch",
    duration: "Week 11 - 12",
    desc: "Commercial run manufacturing, quality seal sign-off, secondary packaging dispatch to primary dealer depots and launch retail locations.",
    deliverables: "Full market release, supply chain tracking, initial market feedback."
  },
  {
    step: "Step 07",
    title: "Route Support & Expansion",
    duration: "Ongoing",
    desc: "Monitoring secondary sales velocity, dealer feedback, re-order cycles, route replenishment, and planning subsequent SKU portfolio additions.",
    deliverables: "Growth reviews, route expansion strategies, operational advisory."
  }
];

export const FAQ_ITEMS = [
  {
    category: "General",
    q: "What exactly does Triumvirate Marketing LLP do?",
    a: "Triumvirate Marketing LLP is an end-to-end business-launch and brand-development partner specializing in the packaged drinking water and beverage industry. Rather than acting purely as an advertising agency or an isolated supplier, Triumvirate coordinates the entire lifecycle—from business planning, naming, and packaging engineering to bottling coordination, compliance adherence, marketing, dealership building, and distribution."
  },
  {
    category: "General",
    q: "Is Triumvirate just a marketing agency?",
    a: "No. While brand positioning and marketing are core competencies, Triumvirate operates as a turnkey business incubation partner. We bridge the gap between technical bottling production, packaging suppliers, regulatory compliance, branding, and ground-level route-to-market distribution."
  },
  {
    category: "General",
    q: "Where is Triumvirate Marketing LLP legally registered?",
    a: "TRIUMVIRATE MARKETING LLP is registered under LLPIN ACX-0768 with its registered office at B No. 9/374A, Arattupuzha, Opposite Dhanalaxmi Bank, Thrissur, Kerala – 680562, India."
  },
  {
    category: "Business Launch",
    q: "Can an entrepreneur launch their own water brand without owning a bottling factory?",
    a: "Yes. Through contract bottling coordination and co-packing arrangements, entrepreneurs can launch their proprietary packaged water brand with significantly lower initial capital expenditure compared to building a greenfield bottling facility from scratch. Triumvirate facilitates and coordinates these relationships."
  },
  {
    category: "Business Launch",
    q: "What is the typical timeframe required to launch a new packaged water brand?",
    a: "A turnkey brand launch typically requires between 8 to 14 weeks from initial concept and brand identity sign-off to first commercial market dispatch, depending on packaging procurement, label cylinder preparation, and production scheduling."
  },
  {
    category: "Business Launch",
    q: "What does the entrepreneur need to provide during the project?",
    a: "The entrepreneur provides the primary strategic vision, territory focus, capital allocation, and operational commitment for local sales and relationship management. Triumvirate provides the end-to-end blueprint, creative development, packaging coordination, and market entry strategy."
  },
  {
    category: "Branding",
    q: "Does Triumvirate handle brand naming and trademark guidance?",
    a: "Yes. We generate comprehensive brand naming options, conduct preliminary trademark class checks, design complete visual identity systems (logos, color palettes, typography), and deliver production-ready vector artworks."
  },
  {
    category: "Branding",
    q: "What makes beverage branding different from other consumer products?",
    a: "In packaged water and beverages, the container shape, label texture, clarity, and shelf contrast drive immediate consumer perception of purity and premium quality. Our designs are engineered specifically for industrial high-speed labelers, wet environments, and retail shelf presence."
  },
  {
    category: "Products",
    q: "What product categories are available through Triumvirate?",
    a: "Our portfolio and incubation capabilities cover Packaged Drinking Water (250ml to 2L), Added Mineral Water, Carbonated Club Soda, and 20L Bulk Water Jars. In addition, Sparkling Mountain Water and Alkaline Water are in active development as upcoming lines."
  },
  {
    category: "Products",
    q: "Are the Sparkling Water and Alkaline Water products currently available?",
    a: "Both Sparkling Water and Alkaline Water are clearly designated as upcoming products currently in formulation, pilot testing, and packaging prototyping. They will be officially rolled out once production standards are finalized."
  },
  {
    category: "Packaging",
    q: "What bottle formats and packaging choices do you support?",
    a: "We support a broad spectrum of formats: 250ml pocket bottles, 300ml dining bottles, 500ml on-the-go bottles, 1000ml (1L) standard bottles, 2000ml family packs, 300ml/600ml glass soda bottles, and 20-litre heavy-duty PC/PET bulk jars."
  },
  {
    category: "Packaging",
    q: "What label printing technologies are utilized?",
    a: "Depending on brand positioning and budget, we coordinate BOPP wrap-around labels, full-body shrink sleeve labels with metallic and matte highlights, transparent pressure-sensitive labels, and luxury paper labels for glass collections."
  },
  {
    category: "Production",
    q: "How is water quality and purification maintained?",
    a: "Bottling operations adhere to standard multi-stage treatment processes including sand filtration, activated carbon filtration, reverse osmosis (RO), micron filtration, UV disinfection, and controlled ozonation to meet stringent statutory standards."
  },
  {
    category: "Production",
    q: "Who manages batch testing and quality compliance?",
    a: "Bottling facilities maintain in-house laboratory testing facilities along with third-party accredited lab certifications to verify physical, chemical, and microbiological compliance for every production batch."
  },
  {
    category: "Dealership",
    q: "What is the role of a Triumvirate dealer or stockist?",
    a: "A dealer holds localized inventory for a designated geographical territory, supplies neighborhood retail shops, supermarkets, restaurants, and institutions, and ensures timely product replenishment and cash flow management."
  },
  {
    category: "Dealership",
    q: "What support does Triumvirate provide to dealers?",
    a: "Dealers receive structured margin guidelines, marketing collateral, point-of-sale branding boards, product catalogs, onboarding guidance, and territory coordination support."
  },
  {
    category: "Distribution",
    q: "How does Triumvirate assist with regional distributor development?",
    a: "We help structure regional distributor terms, delivery route density modeling, primary-to-secondary sales incentives, and credit control guidelines to establish a resilient distribution backbone."
  },
  {
    category: "Distribution",
    q: "Can existing FMCG distributors add Triumvirate water products to their portfolio?",
    a: "Yes. Existing FMCG distributors with established retail van routes, warehousing facilities, and strong retailer relationships are ideal partners for rapid territory expansion."
  },
  {
    category: "Investment",
    q: "What financial returns can be expected from a water brand business?",
    a: "Commercial performance, gross margins, and net profitability depend entirely on investment scale, territory size, local retail pricing, operating efficiencies, demand density, and distribution capabilities. Triumvirate provides illustrative financial models, but does not guarantee fixed profits."
  },
  {
    category: "Investment",
    q: "What are the primary operational costs involved in running a water brand?",
    a: "Key operating expenses include bottle preforms and caps, label printing, bottling processing fees, secondary carton/shrink packaging, transportation and freight, distributor margins, and local marketing support."
  },
  {
    category: "Compliance",
    q: "What statutory licenses are applicable to packaged drinking water in India?",
    a: "Packaged drinking water is strictly regulated. It requires Bureau of Indian Standards (BIS) certification (IS 14543 for Packaged Drinking Water or IS 13428 for Natural Mineral Water), FSSAI food safety licenses, legal metrology compliance, and GST registration."
  },
  {
    category: "Marketing",
    q: "How does a new brand compete against established multinational water brands?",
    a: "New water brands succeed by focusing on hyper-local territory dominance, superior retail margins for shopkeepers, niche institutional relationships (hotels, banquet halls, corporate offices), and distinct premium packaging aesthetics that command immediate shelf attention."
  },
  {
    category: "Marketing",
    q: "Do you assist with B2B marketing materials?",
    a: "Yes. We create professional B2B pitch decks, dealer brochures, price list sheets, product samples boxes, and point-of-sale promotional stands tailored to attract retailers and institutional buyers."
  },
  {
    category: "Contact",
    q: "How can I schedule a consultation with Triumvirate Marketing LLP?",
    a: "You can initiate a consultation by calling +91 98464 42012 or +91 99475 31100, emailing info@triumviratellp.com, or submitting the interactive form on our 'Start Your Brand' or 'Contact' pages."
  }
];

export const RESOURCES_ARTICLES = [
  {
    id: "step-by-step-guide-to-launching-water-brand",
    category: "Business Guide",
    title: "A Strategic Roadmap: Launching a Packaged Drinking Water Brand in India",
    date: "August 2026",
    readTime: "7 min read",
    summary: "A practical breakdown of capital allocation, contract bottling models, SKU planning, and route-to-market strategies for new beverage entrepreneurs.",
    content: "The packaged water industry represents one of the most consistent consumer goods verticals. Unlike discretionary items, hydration is an everyday essential with steady year-round velocity..."
  },
  {
    id: "packaging-design-impact-in-beverage-retail",
    category: "Packaging & Design",
    title: "Bottle Geometry & Shelf Appeal: Why Design Dictates FMCG Velocity",
    date: "July 2026",
    readTime: "5 min read",
    summary: "How preform selection, label substrate choice (BOPP vs Shrink), and ergonomic grip factors influence retailer placement and customer trust.",
    content: "In high-turnover retail environments, consumers make split-second purchasing decisions. A bottle that feels sturdy in hand, possesses pristine optical clarity, and showcases sharp typographic hierarchy stands out..."
  },
  {
    id: "building-profitable-dealer-network",
    category: "Distribution",
    title: "Structuring Resilient Distributor Margins & Route Logistics",
    date: "June 2026",
    readTime: "6 min read",
    summary: "Best practices for establishing territory boundaries, secondary sales pull, and credit control protocols for water and soda distribution.",
    content: "Distribution is the lifeblood of any beverage venture. A brand cannot survive on aesthetic appeal alone; it must ensure that retail shelves are consistently stocked and that distributors remain motivated..."
  },
  {
    id: "regulatory-compliance-standards-water",
    category: "Compliance & Quality",
    title: "Understanding IS 14543 and FSSAI Guidelines for Packaged Water",
    date: "May 2026",
    readTime: "8 min read",
    summary: "An overview of mandatory water quality benchmarks, laboratory testing parameters, and statutory label declaration requirements.",
    content: "Packaged drinking water is classified under mandatory certification standards in India. Ensuring full alignment with chemical, physical, and microbiological thresholds is vital for long-term consumer safety..."
  }
];
