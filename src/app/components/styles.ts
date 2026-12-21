import type { CSSProperties } from "react";

// C&C Warehouse design system — mirrors the sketches Greg shared.
// Warm, paper-based palette with an orange accent that's used sparingly
// for emphasis and CTAs. Inspired by the original hand-drawn mockups.

export const colors = {
  paper: "#fafaf7",
  paperDeep: "#f3efe7",
  ink: "#0b1a2b",
  inkSoft: "#233447",
  steel: "#3a566f",
  steelLight: "#6c7f92",
  accent: "#d96a2c",
  accentDeep: "#b8561f",
  line: "rgba(11, 26, 43, 0.12)",
  lineSoft: "rgba(11, 26, 43, 0.06)",
  mute: "#6c7f92",
  ok: "#2f7d4f",
  warn: "#c07a1f",
};

export const fonts = {
  heading: "'Space Grotesk', ui-sans-serif, system-ui, -apple-system, sans-serif",
  body: "'IBM Plex Sans', ui-sans-serif, system-ui, -apple-system, sans-serif",
  mono: "'DM Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
};

export const radii = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 22,
};

export const shadow = {
  soft: "0 1px 2px rgba(11,26,43,0.04), 0 6px 24px rgba(11,26,43,0.06)",
  lift: "0 2px 4px rgba(11,26,43,0.05), 0 10px 32px rgba(11,26,43,0.08)",
};

export const container: CSSProperties = {
  maxWidth: 1120,
  margin: "0 auto",
  padding: "0 24px",
};

export const buttonPrimary: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "12px 22px",
  fontFamily: fonts.heading,
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: "0.01em",
  color: colors.paper,
  background: colors.accent,
  border: `1px solid ${colors.accentDeep}`,
  borderRadius: radii.md,
  cursor: "pointer",
  textDecoration: "none",
  transition: "transform 120ms ease, background 120ms ease",
};

export const buttonSecondary: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 8,
  padding: "12px 22px",
  fontFamily: fonts.heading,
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: "0.01em",
  color: colors.ink,
  background: "transparent",
  border: `1px solid ${colors.ink}`,
  borderRadius: radii.md,
  cursor: "pointer",
  textDecoration: "none",
  transition: "background 120ms ease, color 120ms ease",
};

export const eyebrow: CSSProperties = {
  fontFamily: fonts.mono,
  fontSize: 12,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: colors.accent,
};

export const cardStyle: CSSProperties = {
  background: colors.paper,
  border: `1px solid ${colors.line}`,
  borderRadius: radii.lg,
  padding: 28,
  boxShadow: shadow.soft,
};

// Business constants used across the site. Keep verifiable facts here.
// Anything still unknown stays as a placeholder so missing data is obvious.

// Hours already published in layout JSON-LD (08:00–16:30) and on /contact.
export const businessHours = {
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  opens: "08:00",
  closes: "16:30",
  display: "Monday–Friday, 8:00 a.m. to 4:30 p.m.",
};

// Primary building. Drive lines match the Ladson card on /facility exactly
// (`distance` + `route`). `name` / `about` match the longer terminal names
// and "about N miles" wording already used on /faq.
export const ladsonLocation = {
  path: "/locations/ladson-sc",
  label: "Ladson (primary)",
  // Query the Ladson page should win: "Ladson SC warehouse".
  query: "Ladson SC warehouse",
  heading: "Ladson SC Warehouse",
  warehousing: "Warehousing in Ladson, SC",
  facilityName: "Ladson facility",
  badge: "Primary",
  street: "137 Acres Drive",
  city: "Ladson",
  state: "SC",
  postal: "29456",
  sqft: "60,000",
  image: "/images/facility-exterior.webp",
  imageAlt: "C&C Warehouse exterior in Ladson, SC",
  geo: { latitude: 32.9837, longitude: -80.1062 },
  drives: [
    {
      label: "Wando Welch",
      name: "Wando Welch",
      distance: "~24 miles",
      about: "about 24 miles",
      route: "short-haul drayage via I-526.",
      road: "I-526",
    },
    {
      label: "NCT",
      name: "North Charleston Terminal",
      distance: "~14 miles",
      about: "about 14 miles",
      route: "quick run down I-26.",
      road: "I-26",
    },
    {
      label: "Leatherman",
      name: "Hugh K. Leatherman",
      distance: "~14 miles",
      about: "about 14 miles",
      route: "direct access off I-26.",
      road: "I-26",
    },
    {
      label: "Inland Port Greer",
      name: "Inland Port Greer",
      distance: "~199 miles",
      about: "about 199 miles",
      route: "I-26 straight shot upstate.",
      road: "I-26",
    },
  ],
};

// Secondary building. Drive lines match the Hanahan card on /facility
// exactly (`distance` + `route`). `name` / `about` match the longer
// terminal names and "about N miles" wording already used on /faq.
export const hanahanLocation = {
  path: "/locations/hanahan-sc",
  label: "Hanahan",
  // Query the Hanahan page should win: "Hanahan SC warehouse".
  query: "Hanahan SC warehouse",
  heading: "Hanahan SC Warehouse",
  warehousing: "Warehousing in Hanahan, SC",
  facilityName: "Hanahan facility",
  badge: "Secondary",
  street: "1014 Northpointe Industrial Blvd",
  city: "Hanahan",
  state: "SC",
  postal: "29410",
  sqft: "30,000",
  image: "/images/facility-interior.webp",
  imageAlt: "C&C Warehouse interior floor with racked inventory",
  geo: { latitude: 32.9182, longitude: -79.9928 },
  drives: [
    {
      label: "Wando Welch",
      name: "Wando Welch",
      distance: "~16 miles",
      about: "about 16 miles",
      route: "across I-526.",
      detail: "across I-526",
    },
    {
      label: "NCT",
      name: "North Charleston Terminal",
      distance: "~7 miles",
      about: "about 7 miles",
      route: "minutes away.",
      detail: "minutes away",
    },
    {
      label: "Leatherman",
      name: "Hugh K. Leatherman",
      distance: "~6 miles",
      about: "about 6 miles",
      route: "the closest terminal to this facility.",
      detail: "the closest terminal to this facility",
    },
    {
      label: "Inland Port Greer",
      name: "Inland Port Greer",
      distance: "~201 miles",
      about: "about 201 miles",
      route: "I-26 upstate.",
      detail: "I-26 upstate",
    },
  ],
};

// Hub for the two operating warehouses. Location breadcrumbs use this path.
export const locationsPath = "/locations";

// Keyword page for "3PL warehouse Charleston SC". It sits beside the ten
// service URLs rather than replacing one of them. Footer, sitemap, and
// the in-body links read this path.
export const threePlPath = "/3pl-charleston-sc";

// Hub for the importer guides. Cards, JSON-LD, the sitemap, and the
// footer read `guides` below so a new guide is listed when it is added
// there. Individual guide breadcrumbs stay pointed at the page they
// already name (a service or the facility page).
export const guidesPath = "/guides";

// Guide that restates the terminal miles already published on /facility
// and /faq. Distances stay on the location objects above.
export const terminalsGuidePath = "/guides/port-of-charleston-terminals";

// Guide that walks an importer from those terminals to Amazon FBA,
// using only facts already published on the service and location pages.
export const fbaGuidePath = "/guides/port-of-charleston-to-amazon-fba";

// Guide that explains General Order in plain language, using only facts
// already published on /services/general-order, /services/bonded-storage,
// /faq, and the rest of the site. No fee is added here.
export const goGuidePath =
  "/guides/general-order-cargo-port-of-charleston";

// Guide that explains container transloading at the Port of Charleston
// in plain language, using only facts already published on
// /services/cross-dock, /services/devanning, /services/deconsolidation,
// /services/drayage, /facility, /faq, and the location pages.
// No rate is added here.
export const transloadGuidePath =
  "/guides/transloading-port-of-charleston";

// Guide that explains cross docking at the Port of Charleston in plain
// language, using only facts already published on /services/cross-dock,
// /services/transloading, /services/deconsolidation, /services/devanning,
// /services/drayage, /facility, /faq, and the location pages.
// Informational intent. The service page remains /services/cross-dock.
// No rate is added here.
export const crossDockGuidePath =
  "/guides/cross-docking-port-of-charleston";

// Dedicated service URL for that same handoff. It is the port-direct
// version of cross-dock, so it stays off the ten-item `serviceLinks` list.
export const transloadServicePath = "/services/transloading";

// Guide that explains container deconsolidation at the Port of Charleston
// in plain language, using only facts already published on
// /services/deconsolidation, /services/devanning, /services/cross-dock,
// /services/transloading, /services/bonded-storage, /services/drayage,
// /facility, /faq, and the location pages. No rate is added here.
export const deconsolidationGuidePath =
  "/guides/container-deconsolidation-port-of-charleston";

// Guide that explains container devanning at the Port of Charleston
// in plain language, using only facts already published on
// /services/devanning, /services/transloading, /services/cross-dock,
// /services/deconsolidation, /services/bonded-storage,
// /services/general-order, /services/drayage, /facility, /faq, /quote,
// and the location pages. No rate is added here.
export const devanningGuidePath =
  "/guides/container-devanning-port-of-charleston";

// Guide for choosing a 3PL warehouse near the Port of Charleston, using
// only facts already published on /3pl-charleston-sc, the service pages,
// /facility, /faq, /quote, /contact, and the location pages.
// No rate is added here.
export const threePlGuidePath =
  "/guides/choosing-a-3pl-warehouse-charleston-sc";

// Guide that compares leasing industrial space with using a public or
// 3PL warehouse, for the Ladson and Hanahan queries. Facts are only
// those already published on the location pages, /facility,
// /3pl-charleston-sc, the service pages, /quote, and /contact.
// The leasing-versus-3PL contrast is generic and non-numeric.
// No rent, lease rate, or handling rate is added here.
export const warehouseSpaceGuidePath =
  "/guides/warehouse-space-ladson-hanahan-sc";

// Guide that explains a CBP Class 3 bonded warehouse at the Port of
// Charleston in plain language, using only facts already published on
// /services/bonded-storage, /services/general-order, /facility, /faq,
// the location pages, and the related service pages. No rate is added.
export const bondedGuidePath =
  "/guides/bonded-warehouse-charleston-sc";

// The ten services on the homepage, in that order.
export const serviceLinks: { label: string; href: string }[] = [
  { label: "Bonded storage", href: "/services/bonded-storage" },
  { label: "General Order (GO) storage", href: "/services/general-order" },
  { label: "Devanning", href: "/services/devanning" },
  { label: "Overweight container reworking", href: "/services/overweight-reworking" },
  { label: "Drayage", href: "/services/drayage" },
  { label: "Cross-dock", href: "/services/cross-dock" },
  { label: "Deconsolidation", href: "/services/deconsolidation" },
  { label: "WMS-tracked inventory", href: "/services/wms" },
  { label: "Pick & pack", href: "/services/pick-pack" },
  { label: "Amazon FBA prep", href: "/services/fba-prep" },
];

function serviceByHref(href: string) {
  const service = serviceLinks.find((item) => item.href === href);
  if (!service) {
    throw new Error(`Missing service link ${href}`);
  }
  return service;
}

// One record per live guide. `title` is that guide's H1. `summary` is
// one or two sentences already printed on that guide — do not add facts
// here. `footerLabel` is the label the footer already uses.
export const guides = [
  {
    path: terminalsGuidePath,
    title: "Warehouse distances to the Port of Charleston terminals",
    summary:
      "Published miles from Ladson and Hanahan to Wando Welch, North Charleston Terminal, Hugh K. Leatherman, and Inland Port Greer. The facility page states that both sit within 25 miles of all three SC Ports Authority ocean terminals — Wando Welch, North Charleston Terminal (NCT), and Hugh K. Leatherman.",
    footerLabel: "Terminal distances",
    service: serviceByHref("/services/drayage"),
  },
  {
    path: fbaGuidePath,
    title: "From the Port of Charleston to Amazon FBA",
    summary:
      "Terminal pickup, a piece-count devan, an optional bond hold, then the prep and forwarding already listed for FBA. This walkthrough is for an importer whose container lands at the Port of Charleston and whose goods are headed to Amazon FBA.",
    footerLabel: "Port to Amazon FBA",
    service: serviceByHref("/services/fba-prep"),
  },
  {
    path: goGuidePath,
    title: "What happens when cargo goes to General Order",
    summary:
      "Unclaimed freight at the Port of Charleston, the 15-day window, and how a release works. General Order is what happens when freight goes unclaimed.",
    footerLabel: "General Order cargo",
    service: serviceByHref("/services/general-order"),
  },
  {
    path: transloadGuidePath,
    title: "What transloading is at the Port of Charleston",
    summary:
      "A container off the chassis, devanned on the dock, and straight to outbound staging. Container transloading in Charleston is the port-direct devan and cross-dock.",
    footerLabel: "Transloading Charleston",
    service: {
      label: "Container transloading",
      href: transloadServicePath,
    },
  },
  {
    path: crossDockGuidePath,
    title: "What cross docking is at the Port of Charleston",
    summary:
      "Freight in on one dock, sorted, and tendered back out without rack storage. Cross-docking is when freight comes in on one dock, gets sorted, and is immediately tendered back out on another dock — without being put away into rack storage in between.",
    footerLabel: "Cross docking Charleston",
    service: serviceByHref("/services/cross-dock"),
  },
  {
    path: deconsolidationGuidePath,
    title: "What container deconsolidation is at the Port of Charleston",
    summary:
      "Break a single inbound container or trailer into multiple outbound shipments — by customer, by store, by region. Especially useful for importers consolidating overseas to save ocean freight, then needing the cargo split once it lands.",
    footerLabel: "Deconsolidation Charleston",
    service: serviceByHref("/services/deconsolidation"),
  },
  {
    path: devanningGuidePath,
    title: "What container devanning is at the Port of Charleston",
    summary:
      "Hand-unload an ocean container at the warehouse, with a piece-count audit against the bill of lading. From a sealed container to a signed tally, with exception photos.",
    footerLabel: "Devanning Charleston",
    service: serviceByHref("/services/devanning"),
  },
  {
    path: threePlGuidePath,
    title: "How to choose a 3PL warehouse in Charleston, SC",
    summary:
      "A checklist for choosing a third-party logistics warehouse near the Port of Charleston: the miles to the terminals, a CBP Class 3 bond, and the floor work after the container lands.",
    footerLabel: "Choosing a 3PL",
    service: {
      label: "3PL warehouse in Charleston, SC",
      href: threePlPath,
    },
  },
  {
    path: warehouseSpaceGuidePath,
    title:
      "Warehouse space in Ladson & Hanahan, SC: leasing vs. a 3PL warehouse",
    summary:
      "A lease is a term on a building you staff and equip. A public or 3PL warehouse is the space and the handling you use, on a floor that already runs.",
    footerLabel: "Leasing vs. a 3PL",
    service: {
      label: "3PL warehouse in Charleston, SC",
      href: threePlPath,
    },
  },
  {
    path: bondedGuidePath,
    title: "How bonded warehouses work at the Port of Charleston",
    summary:
      "Hold imported cargo on bond so duty is not owed until it is entered for consumption. C&C Warehouse is a CBP-designated Class 3 bonded warehouse — an importer's private bonded warehouse — in Ladson and Hanahan, near the Port of Charleston.",
    footerLabel: "Bonded warehouse",
    service: serviceByHref("/services/bonded-storage"),
  },
] as const;

export const business = {
  name: "C&C Warehouse",
  legalName: "C&C Warehouse and Distribution LLC",
  tagline: "US Customs Bonded & General Order warehousing near the Port of Charleston.",
  // Homepage meta description. Kept near 155 characters so the phone
  // number is inside the snippet Google usually shows. Facts match the
  // rest of the site: Class 3, GO, both cities, port, three services.
  metaDescription:
    "Family-run CBP Class 3 bonded and GO warehouse in Ladson & Hanahan, SC, near the Port of Charleston. Devanning, overweight rework, drayage. (843) 818-2332.",
  foundedYear: 1998,
  city: ladsonLocation.city,
  state: ladsonLocation.state,
  postal: ladsonLocation.postal,
  phone: "+1-843-818-2332",
  phoneDisplay: "(843) 818-2332",
  email: "information@candcwarehouse.com",
  portalUrl: "https://portal.candcwarehouse.com",
  portalHost: "portal.candcwarehouse.com",
  teamExperienceYears: 50,
  facilities: [
    {
      label: ladsonLocation.label,
      query: ladsonLocation.query,
      street: ladsonLocation.street,
      city: ladsonLocation.city,
      state: ladsonLocation.state,
      postal: ladsonLocation.postal,
      path: ladsonLocation.path,
    },
    {
      label: hanahanLocation.label,
      query: hanahanLocation.query,
      street: hanahanLocation.street,
      city: hanahanLocation.city,
      state: hanahanLocation.state,
      postal: hanahanLocation.postal,
      path: hanahanLocation.path,
    },
  ],
};

// Sentences shared by the location pages and their LocalBusiness nodes.
// Every clause is already published: role, size, address, Class 3, GO,
// and — for Hanahan — the shorter terminal runs. The lease clause only
// says these pages are not commercial listings.
export const ladsonOperatingLine = `${business.name} operates the ${ladsonLocation.sqft} sq ft primary building at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal} as a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. This is warehousing in ${ladsonLocation.city}, ${ladsonLocation.state}, not a commercial listing of space for lease.`;

export const hanahanOperatingLine = `${business.name} operates the ${hanahanLocation.sqft} sq ft secondary building at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}, closer to the port terminals — the shortest drayage runs in our network. This is warehousing in ${hanahanLocation.city}, ${hanahanLocation.state}, not a commercial listing of space for lease.`;
