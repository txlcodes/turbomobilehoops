export const site = {
  name: "Turbo Mobile Hoops",
  shortName: "Turbo Mobile Hoops",
  phone: "(225) 509-9574",
  phoneHref: "tel:+12255099574",
  email: "turbomobilehoopsllc@gmail.com", // real — from business Facebook page
  address: "Baton Rouge, LA", // mobile rental service — no storefront, we pull up to you
  mapsHref: "https://maps.google.com/?q=Baton+Rouge,+LA",
  hours: "Call or text to book — we confirm your event date fast",
  tagline: "Baton Rouge's mobile basketball hoop trailer — we pull up, you hoop!",
  serving: "Mobile basketball hoop rentals for parties & events across Greater Baton Rouge",
  city: "Baton Rouge",
  region: "Greater Baton Rouge", // broader service region, used in narrative copy
  license: "", // LLC — no professional license applicable, leave blank

  // ── Logo ──────────────────────────────────────────────────────────────
  // Real logo cropped from the client's own Facebook flyer graphic (flame T +
  // basketball + hoop shield, solid black background — blends with the dark header/footer).
  logo: {
    mode: "image" as "image" | "wordmark",
    tagline: "We Pull Up, You Hoop!", // only shown in wordmark mode
  },

  // ── Header orange strip ───────────────────────────────────────────────
  headerTag: "Baton Rouge's Mobile Basketball Hoop Trailer — We Pull Up, You Hoop!",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "A real mobile basketball hoop trailer, delivered and set up wherever your event is — birthday parties, school & field day events, daycare & summer camps, church & youth nights, block parties and vendor events across Greater Baton Rouge.",
  footerVisitLine: "Call or text to check your date",
  footerAreaSuffix: "and surrounding Greater Baton Rouge communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got an event coming up?",
  ctaHeadingAccent: "Let's get the hoops rolling.",
  ctaSub:
    "Call or text to lock in your date — a $75 deposit reserves the trailer and we handle delivery, setup and pickup around your event.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "party" as "party" | "trophy" | "truck" | "flame",
    greeting: "Hey! 🏀 Welcome to Turbo Mobile Hoops. What can we help you book?",
    quick: [
      { key: "book", label: "🏀 Book a date" },
      { key: "pricing", label: "💵 Pricing & deposit" },
      { key: "events", label: "🎉 What events do you cover?" },
      { key: "areas", label: "📍 Do you come to my area?" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      book: "Book a date",
      pricing: "Pricing & deposit",
      events: "Event type question",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the event and date you're looking at?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Turbo Mobile Hoops | Mobile Basketball Hoop Trailer Rental in Baton Rouge, LA",
      description:
        "Turbo Mobile Hoops brings a real mobile basketball hoop trailer to your event in Baton Rouge, LA — birthday parties, school & field day events, daycare & summer camps, church & youth nights, block parties and vendor events. Call or text (225) 509-9574.",
      keywords: [
        "mobile basketball hoop rental Baton Rouge",
        "basketball hoop trailer rental Louisiana",
        "party rental Baton Rouge basketball",
        "school field day basketball rental",
        "birthday party basketball rental Baton Rouge",
        "church youth night basketball rental",
        "block party basketball hoops",
        "portable basketball hoops for events",
      ],
    },
    services: {
      title: "Events We Cover | Turbo Mobile Hoops — Baton Rouge, LA",
      description:
        "Birthday parties, school & field day events, daycare & summer camps, church & youth nights, block parties and vendor events — Turbo Mobile Hoops delivers the trailer, sets it up, and picks it up. Call (225) 509-9574.",
    },
    contact: {
      title: "Contact | Turbo Mobile Hoops — Baton Rouge, LA",
      description:
        "Call or text (225) 509-9574 to lock in your event date for Turbo Mobile Hoops' mobile basketball hoop trailer, serving Baton Rouge and Greater Baton Rouge.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "https://www.facebook.com/61588492714010", icon: "facebook" }, // real
  { label: "Instagram", href: "https://www.instagram.com/turbomobilehoopsllc", icon: "youtube" }, // real handle @turbomobilehoopsllc
  { label: "Google", href: "https://maps.google.com/?q=Baton+Rouge,+LA", icon: "google" },
];

// Contact form service dropdown
export const contactServices = [
  "Birthday Party",
  "School / Field Day Event",
  "Daycare / Summer Camp",
  "Church / Youth Night",
  "Block Party",
  "Vendor / Community Event",
  "Something Else",
];
export const contactFormButtonLabel = "Check My Date & Pricing";

// Orange icon strip directly under the hero
export const serviceStrip = [
  { label: "Birthday Parties", icon: "party" },
  { label: "School & Field Days", icon: "trophy" },
  { label: "Church & Youth Nights", icon: "users" },
  { label: "Block & Vendor Events", icon: "truck" },
];

// "Tired of…" pain points
export const painPoints = [
  "A backyard hoop that's too short, too wobbly, or just not there",
  "Renting a bounce house every year and kids barely touching it",
  "A school or church event that needs something kids actually compete over",
  "Setting up (and taking down) your own equipment for one afternoon",
  "Booking a company that never actually shows up on time",
  "Paying a flat fee with no idea what you're actually getting",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "trophy",
    title: "A Real Hoop Trailer, Not a Toy",
    desc: "Full-size, regulation-height basketball goals mounted on our trailer — real rims, real nets, real competition, not a plastic backyard set.",
  },
  {
    icon: "handshake",
    title: "We Handle Delivery & Setup",
    desc: "We pull the trailer to your location, set it up, and pick it up when the event's over. You just show up and hoop.",
  },
  {
    icon: "party",
    title: "Built for Every Kind of Event",
    desc: "Birthday parties, school field days, daycare and summer camps, church and youth nights, block parties, vendor events — we've done them all.",
  },
  {
    icon: "truck",
    title: "Local & Family-Run in Baton Rouge",
    desc: "A hometown small business, not a franchise — straight answers, fair pricing, and a trailer that actually shows up when it's supposed to.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Full-size basketball hoops delivered right to your event",
  "Setup and breakdown handled for you, start to finish",
  "A $75 deposit locks in your date — no guessing games",
  "Great for kids, teens and adults alike",
  "Serving birthday parties, schools, churches, and community events",
];

// Honest trust strip
export const trustBadges = [
  "Locally Owned",
  "Real Regulation Hoops",
  "Delivery & Setup Included",
  "Deposit Locks Your Date",
  "All Ages Welcome",
  "Baton Rouge Based",
];

// What We Do (image cards)
export const services = [
  {
    title: "Birthday Parties",
    desc: "Turn any backyard or park into a real basketball court for the day — kids love shooting hoops and running pickup games more than another bounce house.",
    img: "/images/repair-plumber.jpg",
  },
  {
    title: "School & Field Day Events",
    desc: "Give your field day a real competitive edge — our hoops are a favorite station for shootout contests, relays and free play between classes.",
    img: "/images/pipes.jpg",
  },
  {
    title: "Daycare & Summer Camps",
    desc: "Keep campers active and entertained with a rotating basketball station — easy to supervise, built to handle a full day of nonstop use.",
    img: "/images/fittings.jpg",
  },
  {
    title: "Church & Youth Nights",
    desc: "Bring energy to your next youth night or community event with real hoops set up right on your church lot or gym parking area.",
    img: "/images/tools.jpg",
  },
  {
    title: "Block Parties & Vendor Events",
    desc: "Give your block party, festival or vendor event an activity that draws a crowd and keeps kids (and grown-ups) coming back for another game.",
    img: "/images/fixtures.jpg",
  },
  {
    title: "Teen Events & Clubs",
    desc: "From teen nights to club events, our hoops bring real competition and great vibes — nonstop action that keeps everyone engaged.",
    img: "/images/faucet.jpg",
  },
];

export const reasons = [
  {
    title: "Real Hoops, Real Competition",
    desc: "Full-size, adjustable basketball goals — not a toy set. Built for actual games, shootouts and pickup competition.",
  },
  {
    title: "We Deliver, Set Up & Pick Up",
    desc: "The trailer shows up, gets set up, and gets picked up when you're done. No equipment to haul or store yourself.",
  },
  {
    title: "One Deposit Locks Your Date",
    desc: "A simple $75 non-refundable deposit reserves the trailer for your event — no last-minute scrambling.",
  },
  {
    title: "Baton Rouge Owned & Operated",
    desc: "A local small business, not a big rental chain — call or text and talk to the person actually pulling the trailer.",
  },
];

export const steps = [
  {
    title: "Call or Text Us",
    desc: "Tell us your event date, location and roughly how many hours you'll need the hoops.",
  },
  {
    title: "Lock In Your Date",
    desc: "A $75 non-refundable deposit reserves the trailer for your event — first come, first served.",
  },
  {
    title: "We Pull Up & Set Up",
    desc: "We arrive ahead of your event, position the trailer, and get every hoop ready to play.",
  },
  {
    title: "You Hoop",
    desc: "Kids, teens or adults — everyone gets real hoops for the length of your event.",
  },
  {
    title: "We Break It Down",
    desc: "When the event wraps up, we handle pickup and breakdown — you don't lift a finger.",
  },
];

export const testimonials = [
  {
    name: "Ashley R. (placeholder)",
    area: "Baton Rouge, LA",
    text: "Booked the hoop trailer for my son's birthday party and it was the hit of the whole afternoon — every kid wanted a turn. Setup was fast and they picked everything up right on time. (Placeholder review — confirm with client before publishing.)",
  },
  {
    name: "Marcus T. (placeholder)",
    area: "Denham Springs, LA",
    text: "We used Turbo Mobile Hoops for our school's field day and the kids didn't want to leave that station. Easy to book, showed up when they said they would. (Placeholder review — confirm with client before publishing.)",
  },
  {
    name: "Pastor Green (placeholder)",
    area: "Zachary, LA",
    text: "Great addition to our youth night — real hoops brought a level of energy the kids don't usually get. Would book again for our next event. (Placeholder review — confirm with client before publishing.)",
  },
];

export const areas = [
  "Baton Rouge",
  "Denham Springs",
  "Zachary",
  "Baker",
  "Central",
  "Port Allen",
  "Gonzales",
  "Prairieville",
  "Walker",
  "Watson",
  "Addis",
  "Plaquemine",
];

export const faqs = [
  {
    q: "What exactly do you provide?",
    a: "A mobile trailer fitted with real, full-size basketball hoops. We deliver it to your event location, set it up, and pick it up when you're finished — you just show up and play.",
  },
  {
    q: "What kinds of events do you do?",
    a: "Birthday parties, school and field day events, daycare and summer camps, church and youth nights, block parties, vendor events, teen events and clubs — basically anywhere people want real hoops for a few hours.",
  },
  {
    q: "How do I book a date?",
    a: "Call or text (225) 509-9574 with your event date, location and how many hours you need us. We'll confirm availability and get you locked in.",
  },
  {
    q: "Do I need to pay a deposit?",
    a: "Yes — a $75 non-refundable deposit reserves your date. Dates fill up, especially on weekends, so we recommend booking as early as possible.",
  },
  {
    q: "How far do you travel?",
    a: "We're based in Baton Rouge and regularly serve the surrounding Greater Baton Rouge area, including Denham Springs, Zachary, Baker, Central, Port Allen, Gonzales and Prairieville. Ask us if your location is outside this range.",
  },
  {
    q: "Do you set everything up, or do we have to?",
    a: "We handle it all — delivery, setup, and pickup at the end of your event. There's no equipment for you to haul, assemble or store.",
  },
  {
    q: "Is this good for all ages?",
    a: "Yes — from little kids taking their first shots to teens and adults running a real pickup game, the hoops are height-adjustable and work for any age group.",
  },
  {
    q: "How many hoops come with the trailer?",
    a: "The trailer is fitted with multiple regulation-style goals, so several people can shoot or play at once instead of waiting in line for a single hoop.",
  },
];

export const gallery = [
  { img: "/images/whb-truck.jpg", title: "Trailer set up at a school event" },
  { img: "/images/repair-plumber.jpg", title: "Loaded up and ready to roll" },
  { img: "/images/pipes.jpg", title: "Towing the trailer to an event" },
  { img: "/images/fittings.jpg", title: "Real hoops, real competition" },
  { img: "/images/tools.jpg", title: "Shooting practice at an event" },
  { img: "/images/fixtures.jpg", title: "Dribbling and pickup games" },
  { img: "/images/commercial.jpg", title: "Serving schools, churches & block parties" },
  { img: "/images/home.jpg", title: "Ready for the next booking" },
];
