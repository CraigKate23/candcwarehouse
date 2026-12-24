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
  fonts,
  hanahanLocation,
  ladsonLocation,
  locationsPath,
  serviceLinks,
  terminalsGuidePath,
  threePlPath,
  warehouseSpaceGuidePath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// the location pages, /locations, /facility, /3pl-charleston-sc, /services,
// /services/bonded-storage, /services/general-order, /services/devanning,
// /services/transloading, /services/cross-dock, /services/pick-pack,
// /services/fba-prep, /services/wms, /services/overweight-reworking,
// /services/drayage, /quote, and /contact. Mile strings come from
// ladsonLocation.drives and hanahanLocation.drives. Combined ranges are
// the strings already printed on /services and /services/drayage.
// The leasing-versus-3PL contrast is generic and non-numeric.
// No rent, lease rate, fee, statistic, customer, or review is added here.

const PATH = warehouseSpaceGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

// 53 characters. `absolute` keeps the layout template from appending
// a second brand suffix. Keywords stay on Ladson, Hanahan, warehouse
// space, lease vs. 3PL.
const TITLE = "Ladson & Hanahan Warehouse Space: Lease vs. 3PL | C&C";
const DESCRIPTION =
  "Leasing vs. a 3PL for warehouse space in Ladson and Hanahan, SC, near the Port of Charleston. Operating floors, not space for lease.";
const H1 =
  "Warehouse space in Ladson & Hanahan, SC: leasing vs. a 3PL warehouse";

// Printed in the hero. The guides hub card repeats these two sentences.
const LEASE_LINE = "A lease is a term on a building you staff and equip.";
const THREE_PL_LINE =
  "A public or 3PL warehouse is the space and the handling you use, on a floor that already runs.";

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
        alt: "C&C Warehouse — warehouse space in Ladson and Hanahan, SC, leasing versus a 3PL near the Port of Charleston",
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
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: locationsPath, label: "Ladson and Hanahan locations" },
  { href: threePlPath, label: "3PL warehouse in Charleston, SC" },
  { href: "/services", label: "Warehouse services" },
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/general-order", label: "General Order storage" },
  { href: "/services/devanning", label: "Container devanning in Charleston" },
  { href: "/services/transloading", label: "Container transloading" },
  { href: "/services/cross-dock", label: "Cross-dock" },
  { href: "/services/pick-pack", label: "Pick and pack" },
  { href: "/services/fba-prep", label: "Amazon FBA prep" },
  { href: "/services/wms", label: "WMS-tracked inventory" },
  { href: "/services/drayage", label: "Drayage" },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: "/facility", label: "Facility" },
  { href: "/quote", label: "Request a quote" },
  { href: "/contact", label: "Contact" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Is the Ladson SC warehouse or the Hanahan SC warehouse space for lease?",
    a: `No. ${business.name} operates the ${ladsonLocation.sqft} sq ft primary building at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal} and the ${hanahanLocation.sqft} sq ft secondary building at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. These are operating warehouses, not a commercial listing of space for lease. Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}.`,
  },
  {
    q: "When does leasing your own industrial warehouse make sense?",
    a: `A lease can make sense when you need a building under your own control for a term, and you are ready to staff it, equip the floor, and run the inventory system yourself. ${LEASE_LINE} This page does not publish a rent, a lease rate, or a lease term. The ${ladsonLocation.query} and the ${hanahanLocation.query} on this site are operating warehouses, not space for lease.`,
  },
  {
    q: "When does a public or 3PL warehouse fit instead of a lease?",
    a: `A public or 3PL warehouse fits when you want the space and the handling you use, without a lease term on the building and without staffing, equipment, or a WMS to build. ${THREE_PL_LINE} ${business.name} is a third-party logistics warehouse near the Port of Charleston. The company has been family-run since ${business.foundedYear}, and the team carries ${business.teamExperienceYears}+ years of combined warehouse experience. Inventory moves between the ${ladsonLocation.city} and ${hanahanLocation.city} buildings as needed. Same WMS, same crew, same phone number, ${business.phoneDisplay}. This page does not publish a rate.`,
  },
  {
    q: "What handling runs at the Ladson and Hanahan warehouses?",
    a: `The services already listed on the site are ${serviceLinks.map((service) => service.label).join(", ")}. Container transloading — the port-direct version of cross-dock, the container off the chassis and the freight straight to outbound staging — runs at both buildings as well. ${business.name} is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. Devanning is the hand-unload at the warehouse with a piece-count audit against the bill of lading. Pick and pack pulls each, inner, case, or pallet. Amazon FBA prep is inspection, FNSKU labeling, polybagging, bundling, and forwarding to Amazon's network. Amazon stopped prepping seller inventory at its US fulfillment centers on January 1, 2026.`,
  },
  {
    q: "How do the Ladson and Hanahan warehouses relate to the Port of Charleston?",
    a: `Both facilities sit within 25 miles of Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. ${hanahanLocation.city} is closer to the port terminals — the shortest drayage runs in our network. From ${hanahanLocation.street}, ${hanahanLocation.city}: ${hanahanMiles}. From ${ladsonLocation.street}, ${ladsonLocation.city}: ${ladsonMiles}. Ranges printed for both buildings: Wando Welch ${PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal ${PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman ${PUBLISHED_RANGE.Leatherman}. Inland Port Greer is ${ladsonGreer.about} from ${ladsonLocation.city} and ${hanahanGreer.about} from ${hanahanLocation.city}.`,
  },
  {
    q: "Is a rent or a handling rate published for warehouse space in Ladson and Hanahan, SC?",
    a: `No rent and no handling rate are published on this page. Quotes come from the documents on that shipment, through the quote form, by phone at ${business.phoneDisplay}, or by email at ${business.email}. The quote page says the more you can tell us up front, the tighter the quote, and if you are not sure of a number, leave it blank. Most quote requests, on that page, come back the same business day. If it is complex — bonded transfers, General Order transfers, overweight rework — that page says the warehouse will call to scope it. Hours published on the site are ${businessHours.display}`,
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
      name: "Locations",
      item: `${SITE_URL}${locationsPath}`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Leasing vs. a 3PL",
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

export default function WarehouseSpaceLadsonHanahanPage() {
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
              href={locationsPath}
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Locations
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Leasing vs. a 3PL</span>
          </nav>

          <div style={eyebrow}>Warehouse space</div>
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
            Operating warehouses near the Port of Charleston, not space for
            lease.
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
            Both are US Customs Bonded. These are operating warehouses, not a
            commercial listing of space for lease.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            {LEASE_LINE} {THREE_PL_LINE} The warehouse page is{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            . The services already listed on the site are on the{" "}
            <Link href="/services" style={linkStyle}>
              services
            </Link>{" "}
            page. This page does not publish a rent or a rate. Use the{" "}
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
          <div style={eyebrow}>1 · A lease</div>
          <h2 style={h2Style}>
            Leasing industrial space means the building is yours for a term.
          </h2>
          <p style={ledeStyle}>
            {LEASE_LINE} You commit to that building for the term. You hire
            the people who work the floor, you put the equipment on the dock,
            and you stand up the system that tracks what is in the building.
            That can make sense when the volume is steady enough to fill a
            building you control, and when you want to run the warehouse
            yourself.
          </p>
          <p style={ledeStyle}>
            This site does not publish a rent, a lease rate, or a lease term.
            The{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            are not offered that way. Both location pages, and the{" "}
            <Link href={locationsPath} style={linkStyle}>
              locations
            </Link>{" "}
            page, say these are operating warehouses, not a commercial listing
            of space for lease.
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
          <div style={eyebrow}>2 · A 3PL</div>
          <h2 style={h2Style}>
            A public or 3PL warehouse is the space and the handling you use.
          </h2>
          <p style={ledeStyle}>
            {THREE_PL_LINE} Using a public or 3PL warehouse does not start
            with a lease term on the building. You use the space and the
            handling the freight needs. You are not staffing that floor,
            buying the equipment for it, or building a warehouse management
            system. The operator already runs those. This page does not
            publish a rate for that handling.
          </p>
          <p style={ledeStyle}>
            {business.name} is that kind of operator near the Port of
            Charleston. The company has been family-run since{" "}
            {business.foundedYear}. Inventory moves between both buildings as
            needed. Same WMS, same crew, same phone number,{" "}
            {business.phoneDisplay}. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            lists 3,000+ racked pallet positions across both buildings, plus
            floor-load capacity for oversized cargo. The{" "}
            <Link href="/services/overweight-reworking" style={linkStyle}>
              overweight
            </Link>{" "}
            page says the floor has the forklift capacity, the floor loading,
            and the dock height to receive and re-palletize dense cargo. The
            customer portal is{" "}
            <a href={business.portalUrl} style={linkStyle}>
              {business.portalHost}
            </a>
            . On-hand, aging, in-and-out activity, and bond status are pulled
            on demand. Bonded, General Order, and free cargo show under one
            logon, for both {ladsonLocation.city} and {hanahanLocation.city}.
            The record is the{" "}
            <Link href="/services/wms" style={linkStyle}>
              WMS
            </Link>
            . The operation is the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · On the floor</div>
          <h2 style={h2Style}>
            Bonded storage, General Order, and the handling after the
            container lands.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/bonded-storage" style={linkStyle}>
              Bonded storage
            </Link>{" "}
            is voluntary. The importer or the broker elects to place cargo on
            bond. {business.name} is a CBP Class 3 bonded warehouse — an
            importer&apos;s private bonded warehouse. Duty is owed when the
            cargo is withdrawn for US consumption, or not at all if it is
            re-exported under bond. Under the standard CBP rule on the bonded
            page, bonded cargo can remain up to five years from the date of
            importation. A Class 3 warehouse can take an in-bond container off
            the terminal and receive it onto the bonded floor without breaking
            the bond.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>{" "}
            is a different status. When freight goes unclaimed past the
            15-day window at the port, CBP moves it to a GO warehouse.{" "}
            {business.name} is a CBP-designated General Order facility in{" "}
            {ladsonLocation.city} and {hanahanLocation.city}. The General
            Order page says the warehouse receives ocean and air GO freight,
            including overweights and partial-claim cargo. Both buildings are
            US Customs Bonded.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/devanning" style={linkStyle}>
              Devanning
            </Link>
            , sometimes called stripping or destuffing, is the hand-unload of
            an ocean container at the warehouse rather than at the port
            terminal, with a piece-count audit against the bill of lading.
            The seal number is recorded against the bill of lading before the
            seal is broken.{" "}
            <Link href="/services/transloading" style={linkStyle}>
              Container transloading
            </Link>{" "}
            is the port-direct version of{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross-dock
            </Link>
            : the container comes off the chassis, is devanned on the dock,
            and the freight moves straight to outbound staging — no put-away,
            no rack pull, no second touch. Cross-dock is freight in one side
            and out the other, often the same day when the windows align,
            sorted by SKU, store, route, or customer. Peak throughput across
            both locations is 30 containers/day. Devanning, reworking, and
            cross-dock are scaled by product mix.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/pick-pack" style={linkStyle}>
              Pick and pack
            </Link>{" "}
            pulls stock — each, inner, case, or pallet — packs it to your
            spec, and tenders it parcel or LTL. Picks are routed off the WMS.
            A pick does not go out against cartons that are still on bond
            until the withdrawal is done.{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep
            </Link>{" "}
            is booked as different work. Amazon stopped prepping seller
            inventory at its US fulfillment centers on January 1, 2026. The
            FBA page says the warehouse inspects, FNSKU-labels, polybags,
            bundles, and forwards the product to Amazon&apos;s network from
            the same dock where the container lands. The{" "}
            <Link href="/services" style={linkStyle}>
              services
            </Link>{" "}
            page lists heavy, oversized, and automotive product as accepted.
            Overweight container reworking, drayage, deconsolidation, and
            WMS-tracked inventory are on that same page with the rest of the
            ten.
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
          <div style={eyebrow}>4 · The port</div>
          <h2 style={h2Style}>
            How Ladson and Hanahan sit against the Port of Charleston.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/drayage" style={linkStyle}>
              Drayage
            </Link>{" "}
            is the short-haul between the SC Ports Authority terminals and the
            warehouse. The ocean terminals named on the drayage page are Wando
            Welch, North Charleston Terminal, and Hugh K. Leatherman. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states that both buildings sit within 25 miles of all three.{" "}
            The{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              Hanahan, SC warehouse
            </Link>{" "}
            is closer to the port terminals — the shortest drayage runs in
            our network. From {hanahanLocation.street}, {hanahanLocation.city}:{" "}
            {hanahanMiles}. From the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              Ladson, SC warehouse
            </Link>{" "}
            at {ladsonLocation.street}, {ladsonLocation.city}: {ladsonMiles}.
          </p>
          <p style={ledeStyle}>
            The ranges the drayage page prints for both buildings are Wando
            Welch {PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal{" "}
            {PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman{" "}
            {PUBLISHED_RANGE.Leatherman}. Inland Port Greer is{" "}
            {ladsonGreer.about} from {ladsonLocation.city} and{" "}
            {hanahanGreer.about} from {hanahanLocation.city}. The per-building
            miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide. The primary address is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            . The secondary address is the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>5 · Which way</div>
          <h2 style={h2Style}>
            Lease the building, or use the floor that already runs.
          </h2>
          <p style={ledeStyle}>
            The contrast below is the general difference between a lease and
            a public or 3PL warehouse. The customs status and the miles are
            the ones already published for this warehouse. None of the four
            is a rate. A number for a specific shipment starts at the{" "}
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
              title="Lease the building"
              body="A term on a building you staff, equip, and run. These pages do not list Ladson or Hanahan as space for lease."
            />
            <CompareCard
              title="Use a 3PL"
              body="The space and the handling you use, on a floor that already has a crew and a WMS. No rate is printed on this page."
            />
            <CompareCard
              title="What is the customs status?"
              body="Class 3 is the voluntary bond. General Order is unclaimed freight past the 15-day window. Both are published for Ladson and Hanahan."
            />
            <CompareCard
              title="How far is the dock?"
              body="Both buildings sit within 25 miles of all three SC Ports Authority ocean terminals. Hanahan is the shorter set of runs."
            />
          </div>
          <p style={ledeStyle}>
            No rent and no rate are printed on this page. The{" "}
            <Link href="/quote" style={linkStyle}>
              quote page
            </Link>{" "}
            says the more you can tell us up front, the tighter the quote,
            and to leave a number blank if you are not sure. Most quote
            requests, on that page, come back the same business day. Call{" "}
            {business.phoneDisplay} or email {business.email}. Hours are{" "}
            {businessHours.display}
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
            The two buildings are the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            . The warehouse page is{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            . The ten services are on the{" "}
            <Link href="/services" style={linkStyle}>
              services
            </Link>{" "}
            page. A number for a specific shipment starts at the{" "}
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
            Questions about warehouse space in Ladson and Hanahan, SC.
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
            A rent and a rate are not printed on this page. Quotes come from
            the documents on that shipment. Use the quote form or call{" "}
            {business.phoneDisplay}. Hours are {businessHours.display}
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
