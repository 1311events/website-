export type JournalInline = string | { text: string; href: string; external?: boolean };

export type JournalBlock =
  | { type: "p"; content: JournalInline[] }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "group"; label: string; items: string[] };

export type JournalPost = {
  slug: string;
  category: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  metaDescription?: string;
  image: string;
  imageAlt: string;
  publishedAt: string;
  body: JournalBlock[];
};

export const BLOG_PATH = "/blog";

export function blogPostPath(slug: string) {
  return `${BLOG_PATH}/${slug}`;
}

function paragraphs(lines: string[]): JournalBlock[] {
  return lines.map((text) => ({ type: "p", content: [text] }));
}

export const journalPosts: JournalPost[] = [
  {
    slug: "corporate-event-rentals-oahu-checklist",
    category: "Corporate Events",
    title: "Corporate Event Rentals on Oʻahu: A Planner’s Checklist for a Seamless Experience",
    seoTitle: "Corporate Event Rentals on Oahu: A Planner’s Checklist",
    excerpt:
      "A practical checklist for furniture, floor plans, catering, staffing, rentals, and event logistics for corporate gatherings on Oʻahu.",
    metaDescription:
      "Plan an elevated corporate event on Oahu with a practical checklist for furniture, floor plans, catering, staffing, rentals and event logistics.",
    image: "/gallery/corporate-events/18-DSC08765.jpg",
    imageAlt: "Guests at a corporate reception with lounge seating at a 1311 Events gathering on Oahu.",
    publishedAt: "2026-12-23",
    body: [
      {
        type: "p",
        content: [
          "An exceptional corporate event is not simply a gathering in a beautiful setting. It is an opportunity to strengthen relationships, communicate a brand's values, recognize accomplishments and make guests feel genuinely welcomed.",
        ],
      },
      {
        type: "p",
        content: [
          "In Hawaiʻi, an inspiring venue can set the tone. But the experience depends on the operational decisions behind it: how guests enter, where they gather, how meals are served, how the room transitions and how vendors work together.",
        ],
      },
      {
        type: "p",
        content: [
          "If you are sourcing corporate event rentals on Oʻahu for a leadership retreat, conference, awards gala or client reception, use this checklist to build a more thoughtful and efficient event. For a broader look at hospitality for business gatherings, read ",
          { text: "Corporate Events in Hawaii", href: "/blog/corporate-events-in-hawaii" },
          ".",
        ],
      },
      { type: "h2", text: "1. Establish the purpose before selecting rentals" },
      {
        type: "p",
        content: [
          "The first question should not be what furniture looks best. It should be what the gathering needs to accomplish.",
        ],
      },
      {
        type: "p",
        content: [
          "An executive dinner calls for a setting that encourages conversation. A product launch may require room for demonstrations, media and networking. An awards gala needs clear sightlines, smooth service and a natural focal point.",
        ],
      },
      {
        type: "p",
        content: [
          "Write a short event brief covering the purpose, estimated attendance, venue, program, desired atmosphere and spending priorities. Give your production and rental partners the same brief. A shared understanding helps every vendor work toward the same experience.",
        ],
      },
      { type: "h2", text: "2. Create a floor plan around guest movement" },
      {
        type: "p",
        content: ["Furniture selections should support the guest journey rather than simply fill the room."],
      },
      {
        type: "p",
        content: [
          "Start by mapping the entrance and registration, beverage stations, networking spaces, meal service, presentation area and restrooms. Consider the paths guests and staff will use throughout the event.",
        ],
      },
      {
        type: "p",
        content: [
          "For a cocktail reception, a combination of standing tables and seated lounge areas can encourage participation while providing places to rest. For a business presentation followed by dinner, consider whether the layout can support both experiences or whether a planned room transition is necessary.",
        ],
      },
      {
        type: "p",
        content: [
          "Confirm the venue's accessibility requirements, designated exits, occupancy rules and approved layouts with the facility and appropriate professionals. These requirements should inform the plan from the beginning, not after rentals have been ordered.",
        ],
      },
      { type: "h2", text: "3. Build the rental checklist by function" },
      {
        type: "p",
        content: [
          "A corporate event may need a combination of functional and decorative elements. Organizing the requirements into groups makes the quote easier to evaluate.",
        ],
      },
      {
        type: "group",
        label: "Guest seating and networking:",
        items: [
          "Dining tables and appropriate seating",
          "Cocktail-height tables",
          "Lounge furniture, side tables and seating zones",
          "Registration or welcome furnishings",
        ],
      },
      {
        type: "group",
        label: "Dining and hospitality:",
        items: [
          "Linens and tabletop accessories",
          "Appropriate glassware, flatware and tableware",
          "Service tables and designated bar or catering areas",
          "Back-of-house furnishings as specified by the catering team",
        ],
      },
      {
        type: "group",
        label: "Presentation and design:",
        items: [
          "Furniture for speakers or panel discussions",
          "Décor and branded display areas",
          "Lighting, sound and audiovisual needs coordinated with specialist vendors",
          "Signage, wayfinding and stage or presentation requirements",
        ],
      },
      {
        type: "group",
        label: "Outdoor or alternative-space requirements:",
        items: [
          "Weather contingency and approved shelter solutions",
          "Site-appropriate flooring or surface protection, if required",
          "Utility and power requirements confirmed with the venue and qualified providers",
          "Delivery and installation access",
        ],
      },
      {
        type: "p",
        content: [
          "These are planning categories rather than a universal inventory list. Confirm individual items, specifications and installation requirements with your rental partner.",
        ],
      },
      { type: "h2", text: "4. Match the design to the brand" },
      {
        type: "p",
        content: [
          "A luxury event does not need to be visually extravagant. It needs to be cohesive and intentional.",
        ],
      },
      {
        type: "p",
        content: [
          "For an executive reception, understated textures and carefully selected furnishings can create a refined atmosphere. A launch might use bolder visual accents inspired by the organization's identity. A recognition dinner may prioritize lighting and a well-defined presentation area.",
        ],
      },
      {
        type: "p",
        content: [
          "Select a limited palette, establish the level of formality and decide which elements deserve visual emphasis. Keeping design decisions consistent helps a temporary event environment feel considered from the moment guests arrive.",
        ],
      },
      {
        type: "p",
        content: [
          "The 1311 Events team provides ",
          { text: "design and décor", href: "/services" },
          " services alongside its ",
          { text: "equipment rentals", href: "/services" },
          " and ",
          { text: "event production", href: "/services" },
          " offerings, allowing clients to discuss the atmosphere and practical requirements together.",
        ],
      },
      { type: "h2", text: "5. Coordinate catering with the floor plan" },
      {
        type: "p",
        content: [
          "Food and beverage service is part of event design, not an independent item to arrange at the last minute.",
        ],
      },
      {
        type: "p",
        content: [
          "A buffet needs different space and traffic considerations than a plated dinner. Passed appetizers work well when servers can move easily through the audience. A chef-led station can become a central experience when its placement, equipment and service timing are thoughtfully coordinated.",
        ],
      },
      {
        type: "p",
        content: [
          "Through its sister company, ",
          { text: "Memoirs Hawaii", href: "https://memoirshawaii.com/", external: true },
          ", 1311 Events can coordinate catering, beverages and professional hospitality alongside event logistics. For a high-end client reception or incentive dinner, this might include customized ",
          { text: "catering menus", href: "https://memoirshawaii.com/menus/", external: true },
          " or a premium seafood tasting, subject to product availability and event requirements.",
        ],
      },
      {
        type: "p",
        content: [
          "When discussing catering, share guest counts, service format, dietary restrictions and the venue's back-of-house provisions. A well-planned environment supports the culinary team as much as it supports guests.",
        ],
      },
      { type: "h2", text: "6. Verify Oʻahu venue logistics early" },
      {
        type: "p",
        content: [
          "Each location has its own operational considerations, particularly when equipment must be transported and installed within limited time windows.",
        ],
      },
      { type: "p", content: ["Before confirming the rental order, ask:"] },
      {
        type: "ul",
        items: [
          "What are the venue's approved delivery and collection windows?",
          "Is there a loading area, service elevator or designated vendor entrance?",
          "Are there access restrictions, surface limitations or venue-specific rules?",
          "Who is responsible for setup, breakdown and removal?",
          "What is the contingency plan if weather affects an outdoor event?",
          "What site approvals, permits or insurance documentation are needed?",
        ],
      },
      {
        type: "p",
        content: [
          "Assign responsibility for these items during planning. Venue-specific restrictions should be confirmed directly rather than assumed from a previous event.",
        ],
      },
      { type: "h2", text: "7. Review the proposal beyond the item price" },
      {
        type: "p",
        content: [
          "A rental quote should be evaluated in the context of the entire event. A visually attractive chair or table is only one component of successful execution.",
        ],
      },
      {
        type: "p",
        content: [
          "Ask what is included in delivery, installation and removal. Understand labor requirements, changes to quantities, scheduling and the terms that apply if your scope shifts.",
        ],
      },
      {
        type: "p",
        content: [
          "A coordinated proposal can also help identify gaps between rental, venue, catering and production responsibilities. Clarity before event day gives the planning team more room to focus on the guest experience.",
        ],
      },
      { type: "h2", text: "8. Establish a final event timeline" },
      {
        type: "p",
        content: [
          "A shared production schedule should connect vendor arrivals, installation, rehearsals, catering setup, guest arrival, the formal program and the final breakdown.",
        ],
      },
      {
        type: "p",
        content: [
          "Identify who can approve last-minute changes, who communicates with the venue and how the team handles unexpected issues. A clear point of contact reduces confusion and helps protect the consistency of the event.",
        ],
      },
      { type: "h2", text: "Frequently asked questions" },
      { type: "h3", text: "How early should I book corporate event rentals in Hawaiʻi?" },
      {
        type: "p",
        content: [
          "Begin inquiries as soon as your venue, expected attendance and date are reasonably established. Lead times depend on the event size, preferred inventory, season and production needs.",
        ],
      },
      { type: "h3", text: "Can rentals and catering be coordinated through one team?" },
      {
        type: "p",
        content: [
          "1311 Events provides rental, design and production support and works with its sister company ",
          { text: "Memoirs Hawaii", href: "https://memoirshawaii.com/", external: true },
          " on catering and bar services. The specific scope can be tailored to your event.",
        ],
      },
      { type: "h3", text: "What should I send when requesting an event rental quote?" },
      {
        type: "p",
        content: [
          "Include your date, venue, attendance, program, design references, preferred rental categories, access details and delivery or installation requirements. A preliminary floor plan is particularly helpful.",
        ],
      },
      { type: "h2", text: "Plan your next corporate gathering with 1311 Events" },
      {
        type: "p",
        content: [
          "A well-produced corporate event should feel effortless to guests—even when the planning behind it is complex. Whether you are organizing a leadership dinner in Honolulu or a larger corporate gathering elsewhere on Oʻahu, bring your production, rental and hospitality requirements into the conversation early.",
        ],
      },
      {
        type: "p",
        content: [
          "Explore 1311 Events' ",
          { text: "services", href: "/services" },
          " and ",
          { text: "contact our team", href: "/contact" },
          " to discuss your vision, event logistics and rental priorities.",
        ],
      },
    ],
  },
  {
    slug: "event-rentals-that-transform-spaces",
    category: "Event Design",
    title: "Event Rentals That Transform Spaces Into Experiences",
    excerpt:
      "Curated furnishings and décor elevate every detail — and simplify planning when rentals are handled by one team.",
    image: "/images/home/eventrentalswedjor.jpg",
    imageAlt: "Event rentals and furnishings prepared for a 1311 Events setup",
    publishedAt: "2026-02-20",
    body: paragraphs([
      "The right rentals do more than fill a room — they set tone, guide guest flow, and bring a creative vision to life.",
      "Our equipment rental catalog includes furnishings, tabletop, décor, and essentials curated for weddings, corporate events, and private celebrations across Oʻahu and beyond.",
      "Browse our inventory online and submit a quote request — our team will confirm availability, delivery, setup, and breakdown so your event runs seamlessly.",
    ]),
  },
  {
    slug: "corporate-events-in-hawaii",
    category: "Corporate Events",
    title: "Corporate Events in Hawaii: Elevating Business Gatherings Through Hospitality",
    excerpt:
      "How thoughtful production and hospitality transform corporate conferences, galas, and retreats in Hawaiʻi.",
    image: "/images/home/ladywedjor.jpg",
    imageAlt: "Hospitality service at a 1311 Events gathering in Hawaii",
    publishedAt: "2026-02-01",
    body: [
      ...paragraphs([
        "Corporate events in Hawaiʻi demand precision — tight timelines, brand standards, and guest experiences that feel both polished and welcoming.",
        "13 Eleven Events supports corporations and nonprofits with full-service coordination, premium rentals, catering partnerships through Memoirs Hawaiʻi, bar services, and experienced on-site staff.",
        "From executive dinners to large-scale galas, our team handles logistics so your leadership can focus on connection, content, and outcomes.",
      ]),
      {
        type: "p",
        content: [
          "For a practical rental and production checklist, see ",
          {
            text: "Corporate Event Rentals on Oʻahu",
            href: "/blog/corporate-event-rentals-oahu-checklist",
          },
          ".",
        ],
      },
    ],
  },
  {
    slug: "planning-a-luxury-wedding-in-hawaii",
    category: "Weddings",
    title: "Planning a Luxury Wedding in Hawaii: A Guide to Creating an Unforgettable Celebration",
    excerpt:
      "From venue selection to catering and rentals, here's how to design a refined wedding experience in Hawaiʻi.",
    image: "/images/home/tablesettignwedjor.jpg",
    imageAlt: "Wedding ceremony seating arranged outdoors in Hawaii",
    publishedAt: "2026-01-15",
    body: paragraphs([
      "Hawaiʻi offers an extraordinary backdrop for luxury weddings — ocean views, warm hospitality, and a sense of place that guests remember long after the celebration ends.",
      "At 13 Eleven Events, we partner with couples to integrate production, rentals, catering, bar services, and on-site coordination under one trusted team. That means fewer vendors to manage and a smoother path from vision to execution.",
      "Start with your guest experience: define the flow from arrival to farewell, then build your design, menu, and service plan around it. Whether you're planning an intimate ceremony or a multi-day celebration, thoughtful planning and local expertise make all the difference.",
    ]),
  },
];

export function getJournalPost(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}
