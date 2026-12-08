import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, faqJsonLd } from "../../components/service-blocks";
import {
  bondedGuidePath,
  business,
  businessHours,
  buttonPrimary,
  buttonSecondary,
  colors,
  container,
  eyebrow,
  fonts,
  goGuidePath,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// /services/bonded-storage, the bonded section of /services, /faq,
// /services/general-order, /services/drayage, /services/deconsolidation,
// /services/transloading, /services/devanning, /services/wms,
// /services/pick-pack, /services/fba-prep, /facility, /3pl-charleston-sc,
// /quote, /contact, and the location pages. Mile strings come from
// ladsonLocation.drives and hanahanLocation.drives. The five-year bonded
// window, the 15-day port window, and the six-month General Order clock
// are the timelines already printed on those pages. No fee, rate, bond
// amount, certification, customer, or review is added here.

const PATH = bondedGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

// 58 characters. A how-to title, so this guide does not use the commercial
// query as its document title. `absolute` keeps the layout template from
// appending the full business name.
const TITLE = "How Bonded Warehouses Work at the Port of Charleston | C&C";
// 134 characters.
const DESCRIPTION =
  "How a Class 3 bonded warehouse works at the Port of Charleston. Duty is deferred until withdrawal. No rate is published on this guide.";
const H1 = "How bonded warehouses work at the Port of Charleston";

// Printed in the hero. The guides hub card repeats these two sentences.
const SUMMARY_A =
  "Hold imported cargo on bond so duty is not owed until it is entered for consumption.";
const SUMMARY_B =
  "C&C Warehouse is a CBP-designated Class 3 bonded warehouse — an importer's private bonded warehouse — in Ladson and Hanahan, near the Port of Charleston.";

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
        alt: "C&C Warehouse — Class 3 bonded warehouse in Charleston, SC, near the Port of Charleston",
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

const RELATED: { href: string; label: string }[] = [
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/general-order", label: "General Order" },
  { href: goGuidePath, label: "General Order cargo" },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: threePlPath, label: "3PL warehouse in Charleston, SC" },
  { href: "/services/deconsolidation", label: "Container deconsolidation" },
  { href: "/services/transloading", label: "Container transloading" },
  { href: "/quote", label: "Request a quote" },
  { href: "/contact", label: "Contact" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "What is a bonded warehouse in Charleston, SC?",
    a: `A bonded warehouse is a facility approved and supervised by US Customs and Border Protection (CBP) where imported merchandise can be stored without paying import duty at the time of arrival. Duty is owed only when the cargo is withdrawn for US consumption, or not at all if it is re-exported. ${business.name}, ${business.legalName}, operates as a CBP-designated Class 3 bonded warehouse, which is the importer's private bonded warehouse classification. Bonded storage runs at the ${ladsonLocation.query}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, and the ${hanahanLocation.query}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}. The company has been family-run since ${business.foundedYear}.`,
  },
  {
    q: "What is CBP bonded storage at a Class 3 warehouse?",
    a: `Class 3 is the importer's private bonded warehouse classification. A Class 3 warehouse can take an in-bond container off the terminal and receive it onto the bonded floor without breaking the bond. The bonded storage page says the container is logged into bonded inventory under CBP supervision. Duty is not owed until the cargo is entered for consumption. In general terms, entry and withdrawal are handled with a customs broker. On this site, the warehouse coordinates with the importer's customs broker on the entry, withdrawal, and re-export documentation, and keeps the warehouse-side recordkeeping CBP requires: receipt, location, withdrawal, and balance. When the importer is ready, that page says the warehouse files the withdrawal with CBP. If the importer does not already have a broker, the bonded storage page says the warehouse can recommend one familiar with the Port of Charleston.`,
  },
  {
    q: "How long can cargo stay in a Class 3 bonded warehouse at the Port of Charleston?",
    a: "Up to five years from the date of importation under the standard CBP rule stated on the bonded storage page. That window is the bonded rule. Bonded inventory is tracked at the SKU / lot level, and CBP permits partial withdrawals against the original entry. A few pallets can be pulled for a domestic order and the rest left on bond. Duty is owed when the cargo is withdrawn for US consumption, or not at all if it is re-exported under bond.",
  },
  {
    q: "How is bonded storage different from General Order in Charleston?",
    a: `Bonded storage is voluntary: the importer or their broker elects to place cargo on bond. General Order is involuntary. When freight sits unclaimed at the port past the 15-day window, CBP can move it to a GO warehouse. ${business.name} handles both and is also a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. The five-year window is the bonded rule. The clock people plan around for unclaimed General Order freight is six months from importation. They are not the same status.`,
  },
  {
    q: "Can cargo on bond be deconsolidated or transloaded?",
    a: "Yes, in the cases already described on the site. Cargo that is still in bond can be deconsolidated on the bonded floor and withdrawn, or re-exported, by destination. The split does not have to break the bond. Container deconsolidation breaks one inbound container or trailer into multiple outbound shipments — by customer, by store, or by region. Transloading can stay under bond when the inbound is in bond and the outbound is also a bonded move, such as a move to another bonded facility or a re-export. That freight can cross the dock under bond without breaking the status. A pick does not go out against cartons that are still on bond until the withdrawal is done.",
  },
  {
    q: "What cargo do you accept on bond, and is a rate published?",
    a: `General merchandise — palletized goods, floor-loaded containers, overweights, automotive parts, consumer goods, and industrial equipment. The bonded storage page says the warehouse does not handle hazardous materials, cold-chain, or live animals. No rate is published on this page. The bonded stay is quoted from what is on the bill of lading. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}.`,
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
      name: "Bonded storage",
      item: `${SITE_URL}/services/bonded-storage`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Bonded warehouse",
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

export default function BondedWarehouseCharlestonGuidePage() {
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
              href="/services/bonded-storage"
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Bonded storage
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Bonded warehouse</span>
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
            {SUMMARY_A}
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
            {SUMMARY_B} The service is the{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded warehouse in Charleston, SC
            </Link>
            . The company is {business.legalName}, family-run since{" "}
            {business.foundedYear}. The primary building is the{" "}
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
            Both are US Customs Bonded. The same buildings are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            . It does not publish a rate. Use the{" "}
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
            <Link href="/contact" className="cta-secondary" style={buttonSecondary}>
              Contact
            </Link>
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
            <Fact label="Designation" value="CBP Class 3" />
            <Fact label="How it starts" value="Voluntary" />
            <Fact label="Max dwell" value="5 years from importation" />
            <Fact label="Warehouses" value="Ladson and Hanahan" />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>1 · What it is</div>
          <h2 style={h2Style}>
            CBP bonded storage in Charleston is a voluntary Class 3 hold.
          </h2>
          <p style={ledeStyle}>
            A bonded warehouse is a facility approved and supervised by US
            Customs and Border Protection (CBP) where imported merchandise
            can be stored without paying import duty at the time of arrival.
            That is the definition on the{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage page
            </Link>
            . Duty is owed only when the cargo is withdrawn for US
            consumption — or never, if it is re-exported. Class 3 is the
            importer&apos;s private bonded warehouse classification.{" "}
            {business.name} operates as that classification in{" "}
            {ladsonLocation.city} and {hanahanLocation.city}, near the Port
            of Charleston.
          </p>
          <p style={ledeStyle}>
            Bonded storage is voluntary: the importer or their broker elects
            to place cargo on bond. The services page says the same thing in
            fewer words: hold imported cargo on bond so duty is not owed
            until you are ready to enter it for consumption. That is useful
            when Customs paperwork is still being sorted, when duty timing
            affects cash flow, or when goods may be re-exported.
          </p>
          <p style={ledeStyle}>
            In general terms, imported goods can remain in a CBP bonded
            warehouse with duty deferred while they stay in bond. Entry and
            withdrawal are handled with a customs broker. On this site, the
            warehouse coordinates with the importer&apos;s customs broker on
            the entry, withdrawal, and re-export documentation, and it
            maintains the warehouse-side recordkeeping CBP requires:
            receipt, location, withdrawal, and balance. The bonded storage
            page also says that when the importer is ready, the warehouse
            files the withdrawal with CBP. Pay duty and release for
            consumption, or re-export under bond and avoid duty entirely.
            If the importer does not already have a broker, that page says
            the warehouse can recommend one familiar with the Port of
            Charleston.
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
          <div style={eyebrow}>2 · How long, and why</div>
          <h2 style={h2Style}>
            Up to five years from importation, withdrawn in part or in full.
          </h2>
          <p style={ledeStyle}>
            Under the standard CBP rule stated on the bonded storage page,
            cargo can remain up to five years from the date of importation.
            That window is the bonded rule. Bonded inventory is tracked at
            the SKU / lot level, and CBP permits partial withdrawals against
            the original entry. Pull a few pallets for a domestic order and
            leave the rest on bond. A pick does not go out against cartons
            that are still on bond until the withdrawal is done. That limit
            is on the{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              pick and pack
            </Link>{" "}
            page.
          </p>
          <p style={ledeStyle}>
            The bonded storage page names four reasons importers put cargo
            on bond.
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
              title="Cash flow"
              body="Defer the duty hit until the goods are actually moving into the US market — useful when import volumes are seasonal or when downstream sales pace the duty payment."
            />
            <CompareCard
              title="Re-export likely"
              body="If some portion of the inbound container is bound for Canada, Mexico, or onward export, bonded storage avoids paying US duty on cargo that never enters US commerce."
            />
            <CompareCard
              title="Documentation in flight"
              body="Customs paperwork, classification questions, or PGA reviews still in motion — bonded storage holds the cargo legally while the entry is sorted."
            />
            <CompareCard
              title="Inventory staging"
              body="Land in bulk through Charleston, hold under bond, and pull duty-paid releases as your distribution plan firms up."
            />
          </div>
          <p style={ledeStyle}>
            The same page describes feeding Amazon from that hold: imported
            inventory stays on bond and is withdrawn in tranches as Amazon
            needs it, with duty deferred on the rest. The prep line is{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              FBA prep
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · Two different holds</div>
          <h2 style={h2Style}>
            Voluntary bonded storage, involuntary General Order.
          </h2>
          <p style={ledeStyle}>
            General Order is not bonded storage. On the{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order page
            </Link>
            , General Order is what happens when freight goes unclaimed.
            When freight sits unclaimed at the port past the 15-day window,
            CBP can move it to a GO warehouse. Bonded storage is the
            voluntary alternative, used before freight ever becomes
            unclaimed. {business.name} handles both. They are not the same
            status, and the site keeps them on separate pages.
          </p>
          <p style={ledeStyle}>
            The five-year window is the bonded rule. It is not the General
            Order clock. The clock people plan around for unclaimed GO
            freight is six months from importation. A plain-language
            walkthrough of the 15-day window, release, and that six-month
            clock is the{" "}
            <Link href={goGuidePath} style={linkStyle}>
              General Order cargo guide
            </Link>
            .
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 14,
            }}
          >
            <CompareCard
              title="Bonded storage"
              body="Voluntary. The importer or broker elects it. Duty is owed when the cargo is withdrawn for US consumption, or not at all if it is re-exported under bond. The bonded page states up to five years from importation."
            />
            <CompareCard
              title="General Order"
              body="Involuntary. Unclaimed freight past the 15-day window at the port can be moved to a GO warehouse. The planning clock for freight that stays unclaimed is six months from importation."
            />
          </div>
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
          <div style={eyebrow}>4 · Ladson and Hanahan</div>
          <h2 style={h2Style}>
            Both buildings are the Class 3 floor, near the Port of Charleston.
          </h2>
          <p style={ledeStyle}>
            Bonded storage runs at both buildings named above.{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.city}
            </Link>{" "}
            is closer to the port terminals — the shortest drayage runs in
            our network. Inventory moves between the buildings as needed.
            Same WMS, same crew, same phone number, {business.phoneDisplay}.
            The primary floor is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.facilityName}
            </Link>
            .
          </p>
          <p style={ledeStyle}>
            From {ladsonLocation.street}, {ladsonLocation.city}: {ladsonMiles}.
            From {hanahanLocation.street}, {hanahanLocation.city}:{" "}
            {hanahanMiles}. Both facilities sit within 25 miles of all three
            SC Ports Authority ocean terminals. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states that figure, and the per-building miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide.
          </p>
          <p style={ledeStyle}>
            The bonded storage page says the container clears the terminal
            and is drayed to the Ladson facility — typically a same-day move
            from Wando Welch, NCT, or Leatherman. The{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            page says a Class 3 warehouse can take an in-bond container off
            the terminal and receive it onto the bonded floor without
            breaking the bond. Receipt under bond means the container is
            logged into bonded inventory under CBP supervision. Goods then
            sit in racked or floor-stored bonded space, tracked in the WMS
            with chain-of-custody documentation through the entire dwell.
          </p>
          <p style={ledeStyle}>
            The bonded storage page states 3,000+ racked positions of bonded
            floor and rack space across two facilities, plus floor-load
            capacity for oversized or palletized loose cargo. It also states
            warehouse legal liability and cargo coverage on stored
            inventory, with limits at $2,000,000. The{" "}
            <Link href="/services/wms" style={linkStyle}>
              WMS page
            </Link>{" "}
            says bonded cargo, General Order cargo, and free cargo sit side
            by side under one logon at{" "}
            <a href={business.portalUrl} style={linkStyle}>
              {business.portalHost}
            </a>
            . Bond status travels with it, so bonded cartons are not mixed
            into a free-cargo pick face.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>5 · While the cargo is on bond</div>
          <h2 style={h2Style}>
            A split or a dock move does not have to break the bond.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/deconsolidation" style={linkStyle}>
              Container deconsolidation
            </Link>{" "}
            breaks one inbound container or trailer into multiple outbound
            shipments — by customer, by store, or by region. Cargo that is
            still in bond can be deconsolidated on the bonded floor and
            withdrawn, or re-exported, by destination. The split does not
            have to break the bond.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/transloading" style={linkStyle}>
              Container transloading
            </Link>{" "}
            is the port-direct handoff: the container comes off the chassis,
            is devanned on the dock, and the freight moves straight to
            outbound staging. That move can stay under bond when the inbound
            is in bond and the outbound is also a bonded move, such as a
            move to another bonded facility or a re-export. That freight can
            cross the dock under bond without breaking the status.
          </p>
          <p style={ledeStyle}>
            An unload under bond is a hand-unload, piece by piece, with a
            documented count and damage notes. The bonded storage page
            points that work at{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            . The cargo the bonded page accepts on bond is general
            merchandise — palletized goods, floor-loaded containers,
            overweights, automotive parts, consumer goods, and industrial
            equipment. That page says the warehouse does not handle
            hazardous materials, cold-chain, or live animals.
          </p>
          <p style={ledeStyle}>
            No rate is printed on this page. The bonded storage page says
            to tell the warehouse what is on the bill of lading, and the
            stay is quoted from that. The{" "}
            <Link href="/quote" style={linkStyle}>
              quote page
            </Link>{" "}
            says the more you can tell us up front, the tighter the quote,
            and to leave a number blank if you are not sure. Most quote
            requests, on that page, come back the same business day. If it
            is complex — bonded transfers, General Order transfers,
            overweight rework — that page says the warehouse will call to
            scope it. Call {business.phoneDisplay} or email {business.email}.
            Hours are {businessHours.display}. To reach the warehouse
            directly, use{" "}
            <Link href="/contact" style={linkStyle}>
              contact
            </Link>
            .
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
            The service page is the{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded warehouse in Charleston, SC
            </Link>
            . The involuntary hold is{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>
            , with the longer walkthrough on the{" "}
            <Link href={goGuidePath} style={linkStyle}>
              General Order cargo guide
            </Link>
            . Terminal miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide. The buildings are the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            , operated as the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            . A split on the bonded floor is{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              container deconsolidation
            </Link>
            . A dock move that can stay in bond is{" "}
            <Link href="/services/transloading" style={linkStyle}>
              container transloading
            </Link>
            . A number for a specific shipment starts at the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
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
            Questions about a bonded warehouse in Charleston, SC.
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
            Tell us what is on the bill of lading.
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
            A rate is not printed on this page. The bonded stay is quoted
            from that shipment. Use the quote form or{" "}
            <Link href="/contact" style={linkStyle}>
              contact
            </Link>
            . Call {business.phoneDisplay}. Hours are {businessHours.display}.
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
            <Link href="/contact" className="cta-secondary" style={buttonSecondary}>
              Contact
            </Link>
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
