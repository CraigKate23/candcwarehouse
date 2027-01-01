import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, faqJsonLd } from "../../components/service-blocks";
import {
  business,
  businessHours,
  buttonPrimary,
  buttonSecondary,
  colors,
  container,
  eyebrow,
  fbaGuidePath,
  fonts,
  goGuidePath,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlGuidePath,
  threePlPath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// /3pl-charleston-sc, /services, /services/bonded-storage,
// /services/general-order, /services/devanning, /services/transloading,
// /services/cross-dock, /services/deconsolidation,
// /services/overweight-reworking, /services/drayage, /services/pick-pack,
// /services/fba-prep, /services/wms, /facility, /faq, /quote, /contact,
// and the location pages. Mile strings come from ladsonLocation.drives
// and hanahanLocation.drives. Combined ranges are the strings already
// printed on /services and /services/drayage. No rate, fee, certification,
// customer, or competitor figure is added here.

const PATH = threePlGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

const TITLE = "Guide to Choosing a 3PL Warehouse in Charleston, SC | C&C";
const DESCRIPTION =
  "Practical guide to choosing a 3PL warehouse near the Port of Charleston. Miles, Class 3 bond, devanning, cross-dock, and WMS. No rate is published.";
const H1 = "How to choose a 3PL warehouse in Charleston, SC";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    url: PATH,
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "C&C Warehouse — guide to choosing a 3PL warehouse in Charleston, SC, in Ladson and Hanahan",
      },
    ],
  },
};

type Drive = {
  label: string;
  name: string;
  distance: string;
  about: string;
  route: string;
};

function driveByLabel(drives: readonly Drive[], label: string): Drive {
  const drive = drives.find((item) => item.label === label);
  if (!drive) {
    throw new Error(`Missing published drive for ${label}`);
  }
  return drive;
}

const OCEAN_LABELS = ["Wando Welch", "NCT", "Leatherman"] as const;

// Ranges already printed on /services and /services/drayage. En dash
// matches those pages.
const PUBLISHED_RANGE: Record<(typeof OCEAN_LABELS)[number], string> = {
  "Wando Welch": "~16\u201324 miles",
  NCT: "~7\u201314 miles",
  Leatherman: "~6\u201314 miles",
};

function buildingMiles(drives: readonly Drive[]) {
  return OCEAN_LABELS.map((label) => {
    const drive = driveByLabel(drives, label);
    const route = drive.route.endsWith(".")
      ? drive.route.slice(0, -1)
      : drive.route;
    return `${drive.name} is ${drive.about}, ${route}`;
  }).join(". ");
}

const ladsonMiles = buildingMiles(ladsonLocation.drives);
const hanahanMiles = buildingMiles(hanahanLocation.drives);
const ladsonGreer = driveByLabel(ladsonLocation.drives, "Inland Port Greer");
const hanahanGreer = driveByLabel(hanahanLocation.drives, "Inland Port Greer");

const RELATED: { href: string; label: string }[] = [
  { href: threePlPath, label: "3PL warehouse in Charleston, SC" },
  { href: "/services", label: "Warehouse services" },
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/general-order", label: "General Order storage" },
  { href: "/services/devanning", label: "Container devanning in Charleston" },
  { href: "/services/transloading", label: "Container transloading" },
  { href: "/services/cross-dock", label: "Cross-dock" },
  { href: "/services/deconsolidation", label: "Port of Charleston deconsolidation" },
  { href: "/services/overweight-reworking", label: "Overweight container reworking" },
  { href: "/services/drayage", label: "Drayage" },
  { href: "/services/pick-pack", label: "Pick and pack" },
  { href: "/services/fba-prep", label: "Amazon FBA prep" },
  { href: "/services/wms", label: "WMS-tracked inventory" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: "/facility", label: "Facility" },
  { href: "/quote", label: "Request a quote" },
  { href: "/contact", label: "Contact" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "What should I look for in a 3PL warehouse in Charleston, SC?",
    a: `Start with the miles from the building to Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. Ask whether it is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. Then ask which floor work is actually run there: devanning, transloading, cross-dock, deconsolidation, overweight container reworking, pick and pack, and Amazon FBA prep. Ask where the count lives. ${business.name} publishes those on the 3PL page and the service pages. Both buildings sit within 25 miles of the three SC Ports Authority ocean terminals. This page does not publish a rate.`,
  },
  {
    q: "How far is C&C from the Port of Charleston terminals?",
    a: `Both facilities sit within 25 miles of Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. ${hanahanLocation.city} is closer to the port terminals — the shortest drayage runs in our network. From ${hanahanLocation.street}, ${hanahanLocation.city}: ${hanahanMiles}. From ${ladsonLocation.street}, ${ladsonLocation.city}: ${ladsonMiles}. Ranges printed for both buildings: Wando Welch ${PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal ${PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman ${PUBLISHED_RANGE.Leatherman}. Inland Port Greer is ${ladsonGreer.about} from ${ladsonLocation.city} and ${hanahanGreer.about} from ${hanahanLocation.city}.`,
  },
  {
    q: "Is this Charleston warehouse bonded, and is General Order the same thing?",
    a: `${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. Both facilities are US Customs Bonded. Bonded storage is voluntary: the importer or the broker elects to place cargo on bond. Duty is owed when the cargo is withdrawn for US consumption, or not at all if it is re-exported under bond. Under the standard CBP rule on the bonded page, bonded cargo can remain up to five years from importation. General Order is a different status. When freight goes unclaimed past the 15-day window at the port, CBP moves it to a GO warehouse.`,
  },
  {
    q: "What is the difference between devanning, transloading, cross-dock, and deconsolidation?",
    a: "Devanning, sometimes called stripping or destuffing, is the hand-unload of an ocean container at the warehouse rather than at the port terminal, with a piece-count audit against the bill of lading. The seal number is recorded against the bill of lading before the seal is broken. Transloading is the port-direct version of cross-dock: the container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. Cross-dock is freight in one side and out the other, often the same day, with little or no dwell. Deconsolidation is the split. One inbound container or trailer becomes multiple outbound shipments — by customer, by store, or by region — each with its own house bill of lading.",
  },
  {
    q: "Can pick and pack and Amazon FBA prep run from the same Charleston warehouse?",
    a: `Yes. Both are listed services, and both can run in the same building. They are booked as different work. Pick and pack pulls stock — each, inner, case, or pallet — packs it to your spec, and tenders it parcel or LTL. A pick does not go out against cartons that are still on bond until the withdrawal is done. Amazon stopped prepping seller inventory at its US fulfillment centers on January 1, 2026. FBA prep is inspection, FNSKU labeling, polybagging, bundling, and forwarding to Amazon's network. Counts for both buildings are on the importer portal at ${business.portalHost}. Bonded, General Order, and free cargo show under one logon.`,
  },
  {
    q: "Is a rate published for a 3PL warehouse in Charleston, SC?",
    a: `No rate is published on this page. Quotes come from the documents on that shipment, through the quote form, by phone at ${business.phoneDisplay}, or by email at ${business.email}. The quote page says the more you can tell us up front, the tighter the quote, and if you are not sure of a number, leave it blank. Most quote requests, on that page, come back the same business day. If it is complex — bonded transfers, General Order transfers, overweight rework — that page says the warehouse will call to scope it. Hours published on the site are ${businessHours.display}.`,
  },
];

const article = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `${SITE_URL}${PATH}`,
  },
  image: `${SITE_URL}/images/og-default.jpg`,
  inLanguage: "en-US",
  author: {
    "@type": "Organization",
    name: business.legalName,
    url: SITE_URL,
  },
  publisher: {
    "@type": "Organization",
    name: business.legalName,
    url: SITE_URL,
  },
};

const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "3PL warehouse in Charleston",
      item: `${SITE_URL}${threePlPath}`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Choosing a 3PL",
      item: `${SITE_URL}${PATH}`,
    },
  ],
};

const linkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

const h2Style = {
  fontFamily: fonts.heading,
  fontSize: "clamp(26px, 3vw, 34px)",
  fontWeight: 700,
  marginTop: 10,
  maxWidth: 720,
} as const;

const ledeStyle = {
  fontFamily: fonts.body,
  fontSize: 16.5,
  lineHeight: 1.65,
  color: colors.steel,
  marginTop: 14,
  maxWidth: 760,
} as const;

export default function ChoosingA3plWarehouseCharlestonPage() {
  return (
    <>
      <JsonLd id="article-jsonld" data={article} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />
      <JsonLd id="breadcrumb-jsonld" data={breadcrumb} />

      <section
        style={{
          padding: "88px 0 56px",
          background: "linear-gradient(180deg, #fafaf7 0%, #f3efe7 100%)",
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <nav
            aria-label="Breadcrumb"
            style={{
              fontFamily: fonts.mono,
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: colors.steel,
              marginBottom: 18,
            }}
          >
            <Link href="/" style={{ color: colors.steel, textDecoration: "none" }}>
              Home
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <Link
              href={threePlPath}
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              3PL warehouse in Charleston
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Choosing a 3PL</span>
          </nav>

          <div style={eyebrow}>Importer guide</div>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(36px, 5vw, 56px)",
              lineHeight: 1.08,
              fontWeight: 700,
              marginTop: 16,
              maxWidth: 880,
            }}
          >
            {H1}
          </h1>
          <p
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(20px, 2.4vw, 28px)",
              lineHeight: 1.25,
              fontWeight: 500,
              color: colors.inkSoft,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            What to check before the container leaves the terminal.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 18,
              maxWidth: 760,
            }}
          >
            {business.name}, family-run since {business.foundedYear}, is a
            third-party logistics warehouse near the Port of Charleston. The
            company is {business.legalName}. The team carries{" "}
            {business.teamExperienceYears}+ years of combined warehouse
            experience. It keeps two buildings in the Charleston metro. The
            primary building is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            , {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}. The secondary building is the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            , {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}. Together the buildings are 90,000+ sq ft.
            Both are US Customs Bonded: a CBP Class 3 bonded warehouse — an
            importer&apos;s private bonded warehouse — and a CBP-designated
            General Order facility. A checklist for choosing a third-party
            logistics warehouse near the Port of Charleston: the miles to the
            terminals, a CBP Class 3 bond, and the floor work after the
            container lands. The warehouse page is the{" "}
            <Link href={threePlPath} style={linkStyle}>
              third-party logistics warehouse in Charleston, SC
            </Link>
            . This page does not publish a rate. Use the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>{" "}
            or call {business.phoneDisplay}.
          </p>
          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 28,
              flexWrap: "wrap",
            }}
          >
            <Link href="/quote" className="cta-primary" style={buttonPrimary}>
              Request a quote
            </Link>
            <a
              href={`tel:${business.phone}`}
              className="cta-secondary"
              style={buttonSecondary}
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section style={{ padding: "36px 0 8px" }}>
        <div style={container}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 18,
            }}
          >
            <Fact label="Primary" value={`${ladsonLocation.sqft} sq ft`} />
            <Fact label="Secondary" value={`${hanahanLocation.sqft} sq ft`} />
            <Fact label="Bond" value="CBP Class 3" />
            <Fact label="Terminals" value="Within 25 miles" />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>1 · The terminals</div>
          <h2 style={h2Style}>
            Start with the miles to Wando Welch, North Charleston Terminal,
            and Leatherman.
          </h2>
          <p style={ledeStyle}>
            Drayage is the short-haul between the SC Ports Authority terminals
            and the warehouse. The ocean terminals named on the{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            page are Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states that both buildings sit within 25 miles of all three.{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.city}
            </Link>{" "}
            is closer to the port terminals — the shortest drayage runs in
            our network. From {hanahanLocation.street}, {hanahanLocation.city}:{" "}
            {hanahanMiles}. From {ladsonLocation.street}, {ladsonLocation.city}:{" "}
            {ladsonMiles}.
          </p>
          <p style={ledeStyle}>
            The ranges the drayage page prints for both buildings are Wando
            Welch {PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal{" "}
            {PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman{" "}
            {PUBLISHED_RANGE.Leatherman}. The per-building miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide.
          </p>
          <p style={ledeStyle}>
            Once the container is available, the{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            page says the appointment is booked and the chassis is lined up —
            standard, tri-axle, or heavy-haul — so the cargo does not sit
            accruing per diem or demurrage. Pools named there are CCM, Direct,
            and TRAC, plus heavy-haul chassis for overweight ocean containers.
            The same crew that drove it can hand it straight to devan.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>2 · Customs status</div>
          <h2 style={h2Style}>
            Ask whether the floor is Class 3 bonded, and whether General
            Order is a separate status.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/bonded-storage" style={linkStyle}>
              Bonded storage
            </Link>{" "}
            is voluntary. The importer or the broker elects to place cargo
            on bond. {business.name} is a CBP Class 3 bonded warehouse — an
            importer&apos;s private bonded warehouse. Duty is owed when the
            cargo is withdrawn for US consumption, or not at all if it is
            re-exported under bond. Under the standard CBP rule on the bonded
            page, bonded cargo can remain up to five years from importation.
            A Class 3 warehouse can take an in-bond container off the
            terminal and receive it onto the bonded floor without breaking
            the bond.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>{" "}
            is unclaimed freight, a different status. When freight goes
            unclaimed past the 15-day window at the port, CBP moves it to a
            GO warehouse. {business.name} is a CBP-designated General Order
            facility in {ladsonLocation.city} and {hanahanLocation.city}. The
            General Order page says the warehouse receives ocean and air GO
            freight, including overweights and partial-claim cargo. The
            plain-language walkthrough is the{" "}
            <Link href={goGuidePath} style={linkStyle}>
              General Order cargo
            </Link>{" "}
            guide. Both buildings are US Customs Bonded. Inventory moves
            between them as needed, on the same WMS and the same phone
            number, {business.phoneDisplay}.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · On the floor</div>
          <h2 style={h2Style}>
            Devanning, transloading, cross-dock, deconsolidation, and
            overweight rework.
          </h2>
          <p style={ledeStyle}>
            These words sit next to each other on the{" "}
            <Link href="/services" style={linkStyle}>
              services
            </Link>{" "}
            page, and they are not interchangeable.{" "}
            <Link href="/services/devanning" style={linkStyle}>
              Devanning
            </Link>
            , sometimes called stripping or destuffing, is the hand-unload at
            the warehouse rather than at the port terminal, with a piece-count
            audit against the bill of lading. The seal number is recorded
            before the seal is broken. After that, cargo can be staged to
            rack, cross-docked, or palletized per the SOP. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states peak throughput across both locations of 30 containers/day.
            Devanning, reworking, and cross-dock are scaled by product mix.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/transloading" style={linkStyle}>
              Container transloading
            </Link>{" "}
            is the port-direct version of{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross-dock
            </Link>
            : off the chassis, devanned on the dock, straight to outbound
            staging — no put-away, no rack pull, no second touch. Cross-dock
            is freight in one side and out the other, often the same day when
            the windows align, sorted by SKU, store, route, or customer.{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              Deconsolidation
            </Link>{" "}
            is the split. One inbound becomes outbound shipments by customer,
            store, or region, each on its own house bill of lading, as LTL or
            truckload. A load can be deconsolidated and then cross-docked, or
            it can sit until each destination is ready.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/overweight-reworking" style={linkStyle}>
              Overweight container reworking
            </Link>{" "}
            splits a container over US highway limits — 80,000 lb gross,
            34,000 lb tandem — then re-palletizes and redistributes it across
            legal-weight loads. Each outbound load is weighed on a certified
            scale and tendered with weight tickets and BOLs. The drayage page
            says that move runs on a heavy-haul chassis under permit from the
            terminal straight to the dock. The facility page states 3,000+
            racked pallet positions across both buildings, plus floor-load
            capacity for oversized cargo. That rack is for freight that is
            put away. A transload does not use it.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>4 · Orders and the count</div>
          <h2 style={h2Style}>
            Pick and pack, Amazon FBA prep, and a count you can open.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/pick-pack" style={linkStyle}>
              Pick and pack fulfillment in Charleston, SC
            </Link>{" "}
            pulls each, inner, case, or pallet from the rack, packs it to
            your spec, and tenders it parcel or LTL. Picks are routed off the
            WMS. A pick does not go out against cartons that are still on
            bond until the withdrawal is done. Daily pickup windows are
            already in place with the major carriers. A carrier rate card is
            not published; freight cost is quoted with the order profile.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep
            </Link>{" "}
            is booked as different work from pick and pack. Amazon stopped
            prepping seller inventory at its US fulfillment centers on
            January 1, 2026. The FBA page says the warehouse inspects,
            FNSKU-labels, polybags, bundles, and forwards the product to
            Amazon&apos;s network from the same dock where the container
            lands. Both can run in the same building. The services page lists
            heavy, oversized, and automotive product as accepted. The
            walkthrough is{" "}
            <Link href={fbaGuidePath} style={linkStyle}>
              from the Port of Charleston to Amazon FBA
            </Link>
            .
          </p>
          <p style={ledeStyle}>
            <Link href="/services/wms" style={linkStyle}>
              WMS-tracked inventory
            </Link>{" "}
            is receive, putaway, pick, and ship in a warehouse management
            system, not on a spreadsheet. The customer portal is{" "}
            <a href={business.portalUrl} style={linkStyle}>
              {business.portalHost}
            </a>
            . On-hand, aging, in-and-out activity, and bond status are pulled
            on demand. Bonded, General Order, and free cargo show under one
            logon, for both {ladsonLocation.city} and {hanahanLocation.city}.
            Lot and serial numbers are tracked when the product has them.
            The phone is still {business.phoneDisplay}. To reach the
            warehouse directly, use{" "}
            <Link href="/contact" style={linkStyle}>
              contact
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>5 · What to ask</div>
          <h2 style={h2Style}>
            Questions to ask before you request a quote.
          </h2>
          <p style={ledeStyle}>
            The answers below are the ones already published for this
            warehouse. They are not a rate. A number for a specific shipment
            starts at the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>
            .
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <CompareCard
              title="How far is the dock?"
              body="Both buildings sit within 25 miles of all three SC Ports Authority ocean terminals. Hanahan is the shorter set of runs."
            />
            <CompareCard
              title="What is the customs status?"
              body="Class 3 is the voluntary bond. General Order is unclaimed freight past the 15-day window. Both are published for Ladson and Hanahan."
            />
            <CompareCard
              title="What happens to the box?"
              body="Devan, transload, cross-dock, deconsolidation, and overweight rework are separate services on this site."
            />
            <CompareCard
              title="Where is the count?"
              body="Receive, putaway, pick, and ship are on the WMS. The importer portal is portal.candcwarehouse.com."
            />
          </div>
          <p style={ledeStyle}>
            No rate is printed on this page. The{" "}
            <Link href="/quote" style={linkStyle}>
              quote page
            </Link>{" "}
            says the more you can tell us up front, the tighter the quote,
            and to leave a number blank if you are not sure. Most quote
            requests, on that page, come back the same business day. Call{" "}
            {business.phoneDisplay} or email {business.email}. Hours are{" "}
            {businessHours.display}.
          </p>
        </div>
      </section>

      <section
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Related pages</div>
          <h2 style={h2Style}>The pages this walkthrough is drawn from.</h2>
          <p style={ledeStyle}>
            The warehouse page is the{" "}
            <Link href={threePlPath} style={linkStyle}>
              third-party logistics warehouse in Charleston, SC
            </Link>
            . The ten services are on the{" "}
            <Link href="/services" style={linkStyle}>
              services
            </Link>{" "}
            page. Both buildings are the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            . Miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide and the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>
            . A number for a specific shipment starts at the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>
            . To reach the warehouse directly, use{" "}
            <Link href="/contact" style={linkStyle}>
              contact
            </Link>
            .
          </p>
          <ul
            style={{
              marginTop: 28,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 10,
              maxWidth: 880,
            }}
          >
            {RELATED.map((item) => (
              <li key={item.href}>
                <TextLink href={item.href} label={item.label} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ padding: "56px 0 24px" }}>
        <div style={container}>
          <div style={eyebrow}>FAQ</div>
          <h2 style={h2Style}>
            Questions about choosing a 3PL warehouse in Charleston, SC.
          </h2>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gap: 14,
              maxWidth: 880,
            }}
          >
            {FAQ.map((item) => (
              <details
                key={item.q}
                style={{
                  background: colors.paper,
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: "18px 22px",
                }}
              >
                <summary
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 17,
                    fontWeight: 600,
                    color: colors.ink,
                    cursor: "pointer",
                    listStyle: "none",
                  }}
                >
                  {item.q}
                </summary>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: colors.steel,
                    marginTop: 12,
                    marginBottom: 0,
                  }}
                >
                  {item.a}
                </p>
              </details>
            ))}
          </div>
          <p style={{ ...ledeStyle, marginTop: 22 }}>
            More answers are on the{" "}
            <Link href="/faq" style={linkStyle}>
              FAQ
            </Link>
            . To reach the warehouse directly, use{" "}
            <Link href="/contact" style={linkStyle}>
              contact
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "48px 0 40px" }}>
        <div style={{ ...container, textAlign: "center" }}>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3.2vw, 36px)",
              fontWeight: 700,
              maxWidth: 680,
              margin: "0 auto",
            }}
          >
            Send the documents on that shipment.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 17,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 560,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            A rate is not printed on this page. Quotes come from the
            documents on that shipment. Use the quote form or call{" "}
            {business.phoneDisplay}. Hours are {businessHours.display}.
          </p>
          <div
            style={{
              marginTop: 26,
              display: "flex",
              justifyContent: "center",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <Link href="/quote" className="cta-primary" style={buttonPrimary}>
              Request a quote
            </Link>
            <a
              href={`tel:${business.phone}`}
              className="cta-secondary"
              style={buttonSecondary}
            >
              Call {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function CompareCard({ title, body }: { title: string; body: string }) {
  return (
    <div
      style={{
        background: colors.paper,
        border: `1px solid ${colors.line}`,
        borderRadius: 12,
        padding: 20,
      }}
    >
      <h3
        style={{
          fontFamily: fonts.heading,
          fontSize: 18,
          fontWeight: 700,
          color: colors.ink,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontFamily: fonts.body,
          fontSize: 15,
          lineHeight: 1.6,
          color: colors.steel,
          marginTop: 8,
          marginBottom: 0,
        }}
      >
        {body}
      </p>
    </div>
  );
}

function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        padding: "14px 16px",
        background: colors.paper,
        border: `1px solid ${colors.line}`,
        borderRadius: 12,
        fontFamily: fonts.heading,
        fontSize: 16,
        fontWeight: 600,
        color: colors.ink,
        textDecoration: "none",
      }}
    >
      {label}
    </Link>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div
      style={{
        background: colors.paper,
        border: `1px solid ${colors.line}`,
        borderRadius: 12,
        padding: 18,
      }}
    >
      <div
        style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          color: colors.steel,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: fonts.heading,
          fontSize: 18,
          fontWeight: 600,
          color: colors.ink,
          marginTop: 6,
        }}
      >
        {value}
      </div>
    </div>
  );
}
