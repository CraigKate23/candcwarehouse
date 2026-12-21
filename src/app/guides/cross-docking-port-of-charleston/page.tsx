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
  crossDockGuidePath,
  deconsolidationGuidePath,
  devanningGuidePath,
  eyebrow,
  fonts,
  hanahanLocation,
  ladsonLocation,
  locationsPath,
  terminalsGuidePath,
  transloadGuidePath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// /services/cross-dock, /services (cross-dock section), /services/transloading,
// /services/devanning, /services/deconsolidation, /services/drayage,
// /services/bonded-storage, /services/pick-pack, /services/fba-prep,
// /facility, /faq, /quote, /contact, and the location pages.
// Mile strings come from ladsonLocation.drives and hanahanLocation.drives.
// Combined ranges are the strings already printed on /services and
// /services/drayage. No rate, fee, or new throughput figure is added here.

const PATH = crossDockGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

const TITLE = "Port of Charleston Cross Docking Guide | C&C";
const DESCRIPTION =
  "Importer guide: what cross docking is at the Port of Charleston. Freight in on one dock, sorted, and tendered out without rack storage.";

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
        alt: "C&C Warehouse — guide to cross docking at the Port of Charleston, in Ladson and Hanahan, SC",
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

const TERMINALS = OCEAN_LABELS.map((label) => ({
  label,
  ladson: driveByLabel(ladsonLocation.drives, label),
  hanahan: driveByLabel(hanahanLocation.drives, label),
  range: PUBLISHED_RANGE[label],
}));

function headingFor(label: string, name: string) {
  if (label === "NCT") return `${name} (NCT)`;
  return name;
}

function buildingMiles(drives: readonly Drive[]) {
  return TERMINALS.map((terminal) => {
    const drive = driveByLabel(drives, terminal.label);
    const route = drive.route.endsWith(".")
      ? drive.route.slice(0, -1)
      : drive.route;
    return `${drive.name} is ${drive.about}, ${route}`;
  }).join(". ");
}

const ladsonMiles = buildingMiles(ladsonLocation.drives);
const hanahanMiles = buildingMiles(hanahanLocation.drives);

const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Inbound drayage from the terminals",
    body: "Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg into either building. Once the container is available, the appointment is booked, the chassis is lined up, and the move is dispatched so the cargo does not sit accruing per diem or demurrage. The same crew that drove the container can hand it straight to the unload.",
  },
  {
    n: "02",
    title: "Dock sort and staging",
    body: "Before the inbound arrives, the ASN or load list is in hand and the dock plan names the inbound door, the outbound doors, and the carriers scheduled to pull. Inbound is unloaded onto a striped staging zone and piece-counted, or pallet-counted, against the ASN. Freight is then sorted by SKU, store, route, customer, or retailer DC, labeled to the downstream WMS spec, and walked to the outbound staging lane. The cargo is staged for movement, not for storage.",
  },
  {
    n: "03",
    title: "Outbound tender",
    body: "The outbound carrier checks in, BOLs are generated, and the outbound ASN goes to the receiving DC. The load leaves. The cargo touches the floor, and it does not dwell. The clock starts at the inbound gate and ends at the outbound seal.",
  },
];

const RELATED: { href: string; label: string }[] = [
  { href: "/services/cross-dock", label: "Cross docking in Charleston, SC" },
  { href: "/services/transloading", label: "Container transloading" },
  { href: transloadGuidePath, label: "Transloading at the Port of Charleston" },
  { href: "/services/devanning", label: "Container devanning in Charleston" },
  { href: devanningGuidePath, label: "Container devanning at the Port of Charleston" },
  { href: "/services/deconsolidation", label: "Port of Charleston deconsolidation" },
  { href: deconsolidationGuidePath, label: "Container deconsolidation at the Port of Charleston" },
  { href: "/services/drayage", label: "Drayage" },
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/facility", label: "Facility" },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: locationsPath, label: "Locations" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: "/quote", label: "Request a quote" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "What is cross docking at the Port of Charleston?",
    a: `Cross-docking is when freight comes in on one dock, gets sorted, and is immediately tendered back out on another dock — without being put away into rack storage in between. The cargo touches the warehouse floor, but it doesn't dwell. It is the right shape when transit time matters more than storage cost. At the Port of Charleston, that work runs at ${business.name} in Ladson and Hanahan. The company is ${business.legalName}, family-run since ${business.foundedYear}. The primary building is ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The secondary building is ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. The service page for that floor work is cross docking in Charleston, SC. This page is the importer guide.`,
  },
  {
    q: "How is cross docking different from transloading?",
    a: "Cross-docking is freight in on one dock, sorted, and immediately tendered back out on another dock, without rack storage in between. Transloading is the port-direct version of that cross-dock. Container transloading in Charleston is the port-direct devan and cross-dock. The container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. It pairs with the same-crew drayage and devan pattern. The cargo touches the warehouse floor, but it doesn't dwell. The services page calls transloading the port-direct version of cross-dock, and the FAQ lists the service as cross-dock (transload). A Charleston cross dock can take a container in and a truck out. That most common shape is named on the cross-dock page: the container is drayed from Wando Welch, NCT, or Leatherman, hand-unloaded at the dock, and the freight moves directly to outbound staging for the carriers pulling that day.",
  },
  {
    q: "How is cross docking different from deconsolidation and from rack storage?",
    a: "Deconsolidation is the split. One master bill becomes several outbound shipments, each with its own house bill of lading, by customer, by store, or by region. Floor-loaded freight is devanned and piece-counted first, then sorted to destination. Palletized freight is broken down only as far as the manifest requires. A load can be deconsolidated and then cross-docked, or it can sit until each destination is ready. Cross-dock is about speed: freight in one side and out the other, often the same day, with little or no dwell. Rack storage is the put-away the cross-dock page is written against. Cross-dock cargo is staged for movement, not for storage. If the outbound carrier does not pull until the following day, the freight is staged on the floor, not in rack, and tendered at the booked appointment. The facility page states 3,000+ racked pallet positions across both buildings, plus floor-load capacity for oversized cargo. That rack is for freight that is put away. Pick and pack pulls stock from that rack. Cross-dock freight is not put away into it.",
  },
  {
    q: "What is the dock flow from the Port of Charleston terminals to outbound tender?",
    a: `Drayage is the short-haul between the SC Ports Authority terminals and the warehouse. The terminals named for that inbound leg are Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. Once the container is available, the appointment is booked, the chassis is lined up (standard, tri-axle, or heavy-haul), and the move is dispatched so the cargo does not sit accruing per diem or demurrage. The driver pulls the container off the stack, takes possession, and confirms the seal is intact before leaving the gate. A seal anomaly is photographed and reported before transit. The cross-dock page says that same drayage is the inbound leg into either building. Before the freight arrives, the ASN or load list is in hand and the dock plan is sketched: which inbound door, which outbound doors, and which carriers are scheduled to pull. Inbound is unloaded onto a striped staging zone and piece-counted, or pallet-counted, against the ASN. A short, an over, or damage is flagged before the freight is blended into the sort. The sort is by SKU, by store, by route, by customer, by retailer DC, or a combination. Freight is labeled to the downstream WMS's spec and walked to the outbound staging lane for the carrier that is pulling it. When the carrier checks in, BOLs are generated and the outbound ASN goes to the receiving DC. Same-day when the inbound and outbound windows align — in the door, sorted, and out again before the next shift. When the outbound carrier does not pull until the following day, the freight is staged on the floor, not in rack, and tendered at the booked appointment. After the unload, the empty is returned and the chassis is split back to the originating terminal. Ranges printed for both buildings: Wando Welch ${PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal ${PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman ${PUBLISHED_RANGE.Leatherman}. From ${ladsonLocation.street}, ${ladsonLocation.city}: ${ladsonMiles}. From ${hanahanLocation.street}, ${hanahanLocation.city}: ${hanahanMiles}. Both buildings sit within 25 miles of all three ocean terminals.`,
  },
  {
    q: "When do shippers use cross docking in Charleston?",
    a: "The cross-dock page names four situations where the no-storage shape pays off. Retailer compliance windows: when the receiving big-box DC has a tight delivery window and the inbound from the port doesn't line up cleanly, cross-dock turns one big inbound into several appointment-perfect outbounds without paying for storage in between. DC bypass: cargo is already destined for known stores or regional DCs, so sending it through the importer's own warehouse first just adds touches. Time-defined consolidations: multiple inbounds — LCL, less-than-truckload, parcel, and container loads — need to be combined into one outbound load by a specific time. Port-direct devan and cross-dock: container off the chassis, devanned on the dock, and the freight moves straight to outbound staging. That last case is transloading, the port-direct version of this cross-dock.",
  },
  {
    q: "How does a Charleston cross dock connect with the Ladson and Hanahan facilities?",
    a: `Cross-dock runs from both buildings. The primary floor is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The secondary floor is the ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. ${hanahanLocation.city} is closer to the port terminals — the shortest drayage runs in our network. Inventory moves between both buildings as needed. Same WMS, same crew, same phone number. Together the buildings are 90,000+ sq ft. Both are US Customs Bonded: a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix.`,
  },
  {
    q: "Can cross-dock cargo stay in bond?",
    a: `Yes, when the inbound is in-bond and the outbound is also a bonded move, such as a move to another bonded facility or a re-export. The cross-dock page says that freight can be cross-docked under bond without breaking the status. The drayage page says a Class 3 warehouse can take an in-bond container off the terminal and receive it onto the bonded floor without breaking the bond. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}.`,
  },
  {
    q: "What should I send for a cross-dock quote, and is a rate published?",
    a: `No rate is published on this page. The cross-dock page asks for the routing guide, the inbound shape, and the outbound destinations, and says the dock plan is quoted from those. If a retailer has a compliance manual, share it before the first load. The quote page says the more you can tell us up front, the tighter the quote, and if you are not sure of a number, leave it blank. Most quote requests, on that page, come back the same business day. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}.`,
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
      name: "Cross-dock",
      item: `${SITE_URL}/services/cross-dock`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Cross docking",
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

export default function CrossDockingPortOfCharlestonPage() {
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
              href="/services/cross-dock"
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Cross-dock
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Cross docking</span>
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
            What cross docking is at the Port of Charleston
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
            Freight in on one dock, sorted, and tendered back out without
            rack storage.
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
            This is a Port of Charleston cross docking guide. Cross-docking
            is when freight comes in on one dock, gets sorted, and is
            immediately tendered back out on another dock — without being
            put away into rack storage in between. The cargo touches the
            warehouse floor, but it doesn&apos;t dwell. {business.name},
            family-run since {business.foundedYear}, keeps two buildings in
            the Charleston metro. The company is {business.legalName}. The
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
            General Order facility. The service page is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            . This page restates that floor work, plus{" "}
            <Link href="/services/transloading" style={linkStyle}>
              container transloading
            </Link>
            ,{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              deconsolidation
            </Link>
            , and{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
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
            <Fact label="Turn" value="Same-day when windows align" />
            <Fact label="Sort" value="SKU · store · route · DC" />
            <Fact label="Storage" value="Staged on the floor, not in rack" />
            <Fact label="Bond" value="Carries through when both legs are bonded" />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>1 · What it is</div>
          <h2 style={h2Style}>
            Freight in one dock, sorted on the floor, out the other side.
          </h2>
          <p style={ledeStyle}>
            The{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>{" "}
            page states the definition in one place. Cross-docking is when
            freight comes in on one dock, gets sorted and immediately
            tendered back out on another dock — without being put away into
            rack storage in between. The cargo touches the warehouse floor,
            but it doesn&apos;t dwell. It&apos;s the right shape when transit
            time matters more than storage cost. A Charleston cross dock, on
            that page, runs near the Port of Charleston at Ladson and
            Hanahan.
          </p>
          <p style={ledeStyle}>
            The{" "}
            <Link href="/services" style={linkStyle}>
              services page
            </Link>{" "}
            says the same thing in fewer words. Cross-dock receives freight
            on one dock, sorts it, and tenders it back out the other side
            without warehousing it in between. The{" "}
            <Link href="/faq" style={linkStyle}>
              FAQ
            </Link>{" "}
            lists the service as cross-dock (transload), one of the ten
            services. Cross-dock isn&apos;t put-away in a hurry — it&apos;s
            a different dock plan from the start. Cargo is staged for
            movement, sort criteria are loaded before the inbound arrives,
            and the outbound carriers are sequenced against the sort. This
            page does not publish a rate.
          </p>
          <ol
            style={{
              listStyle: "none",
              padding: 0,
              margin: "32px 0 0",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 18,
            }}
          >
            {STEPS.map((step) => (
              <li
                key={step.n}
                style={{
                  background: colors.paper,
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: 22,
                }}
              >
                <div
                  style={{
                    fontFamily: fonts.mono,
                    fontSize: 12,
                    color: colors.accent,
                    letterSpacing: "0.16em",
                  }}
                >
                  STEP {step.n}
                </div>
                <h3
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 19,
                    fontWeight: 600,
                    marginTop: 8,
                    color: colors.ink,
                  }}
                >
                  {step.title}
                </h3>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    color: colors.steel,
                    marginTop: 10,
                    marginBottom: 0,
                  }}
                >
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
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
          <div style={eyebrow}>2 · How the words differ</div>
          <h2 style={h2Style}>
            Transloading, deconsolidation, and rack storage.
          </h2>
          <p style={ledeStyle}>
            These words sit next to each other on the site, and they are
            not interchangeable.{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              Cross docking in Charleston, SC
            </Link>{" "}
            is freight in on one dock, sorted, and immediately tendered back
            out on another dock — without being put away into rack storage
            in between.{" "}
            <Link href="/services/transloading" style={linkStyle}>
              Container transloading
            </Link>{" "}
            is the port-direct version of that cross-dock. The container
            comes off the chassis, is devanned on the dock, and the freight
            moves straight to outbound staging — no put-away, no rack pull,
            no second touch. The walkthrough of that handoff is the{" "}
            <Link href={transloadGuidePath} style={linkStyle}>
              transloading Charleston
            </Link>{" "}
            guide.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/deconsolidation" style={linkStyle}>
              Deconsolidation
            </Link>{" "}
            is the split. The deconsolidation page says cross-dock is about
            speed — freight in one side and out the other, often the same
            day, with little or no dwell — and deconsolidation is about the
            split itself. One master bill becomes several outbound
            shipments, each with its own house BOL. A load can be
            deconsolidated and then cross-docked, or it can sit until each
            destination is ready. The cross-dock page points at the same
            line: when one inbound container has to become several house
            BOLs, that split is deconsolidation. Floor-loaded freight is
            devanned and piece-counted first, then sorted to destination.
            Palletized freight is broken down only as far as the manifest
            requires. The longer walkthrough of that split is the{" "}
            <Link href={deconsolidationGuidePath} style={linkStyle}>
              container deconsolidation
            </Link>{" "}
            guide.
          </p>
          <p style={ledeStyle}>
            Rack storage is the put-away the cross-dock page is written
            against. Cargo for a cross-dock is staged for movement, not for
            storage. When the outbound carrier does not pull until the
            following day, that page says the freight is staged on the
            floor, not in rack, and tendered at the booked appointment. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states 3,000+ racked pallet positions across both buildings,
            plus floor-load capacity for oversized cargo. That rack is for
            freight that is put away.{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              Pick and pack
            </Link>{" "}
            pulls each, inner, case, or pallet from that rack. Cross-dock
            freight is staged to move and is not put away into that rack.{" "}
            <Link href="/services/devanning" style={linkStyle}>
              Devanning
            </Link>{" "}
            is the hand-unload. After that count, cargo can be staged to
            rack, cross-docked to an outbound carrier, or palletized per
            the SOP. The plain-language page for that unload is the{" "}
            <Link href={devanningGuidePath} style={linkStyle}>
              container devanning Charleston
            </Link>{" "}
            guide.{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              Bonded storage
            </Link>{" "}
            is a different hold again: voluntary, elected by the importer
            or the broker.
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
              title="Cross-dock"
              body="In on one dock, sorted, and tendered out on another without rack storage in between. The cargo touches the floor, but it doesn't dwell."
            />
            <CompareCard
              title="Transloading"
              body="Port-direct cross-dock: off the chassis, devanned on the dock, straight to outbound staging. No put-away, no rack pull, no second touch."
            />
            <CompareCard
              title="Deconsolidation"
              body="The split of one inbound into several house bills of lading, by customer, store, or region. A load can be deconsolidated and then cross-docked, or it can sit until each destination is ready."
            />
            <CompareCard
              title="Rack storage"
              body="Put-away into rack. The buildings have 3,000+ racked pallet positions. If the outbound carrier does not pull until the following day, the freight stays on the floor, not in rack."
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · Dock flow</div>
          <h2 style={h2Style}>
            From Wando Welch, North Charleston Terminal, or Leatherman, then
            out again.
          </h2>
          <p style={ledeStyle}>
            <Link href="/services/drayage" style={linkStyle}>
              Drayage
            </Link>{" "}
            is the short-haul between an ocean terminal and the warehouse.
            The drayage page names Wando Welch, North Charleston Terminal,
            and Hugh K. Leatherman. Once the container is available at the
            SC Ports Authority terminal, that page says the appointment is
            booked, the chassis is lined up (standard, tri-axle, or
            heavy-haul), and the move is dispatched so the cargo does not
            sit accruing per diem or demurrage. Chassis are coordinated
            through the pool providers named there — CCM, Direct, and TRAC —
            plus heavy-haul chassis for overweight ocean containers.
            Split-and-return of the chassis to the originating terminal is
            part of that drayage scope.
          </p>
          <p style={ledeStyle}>
            The driver pulls the container off the stack, takes possession,
            and confirms the seal is intact before leaving the gate. A seal
            anomaly is photographed and reported before transit, not after.
            The{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross-dock page
            </Link>{" "}
            says drayage from those three terminals is the inbound leg into
            either building. The same crew that drove it can hand it
            straight to the unload — no intermediate yard, no second
            handoff. Hanahan is described on the facility page as closer to
            the port terminals — the shortest drayage runs in the network.
            Per-building miles, including Inland Port Greer, are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide. The ranges under each terminal below are the ones the
            drayage page prints for both buildings. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            states that both buildings sit within 25 miles of all three SC
            Ports Authority ocean terminals.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 14,
            }}
          >
            {TERMINALS.map((terminal) => (
              <article
                key={terminal.label}
                style={{
                  background: colors.paper,
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: 18,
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
                  {headingFor(terminal.label, terminal.ladson.name)}
                </h3>
                <dl
                  style={{
                    marginTop: 14,
                    display: "grid",
                    gap: 12,
                    marginBlockEnd: 0,
                  }}
                >
                  <DriveLine
                    building={ladsonLocation.city}
                    href={ladsonLocation.path}
                    drive={terminal.ladson}
                  />
                  <DriveLine
                    building={hanahanLocation.city}
                    href={hanahanLocation.path}
                    drive={terminal.hanahan}
                  />
                </dl>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 14,
                    lineHeight: 1.5,
                    color: colors.steel,
                    marginTop: 14,
                    marginBottom: 0,
                  }}
                >
                  Both buildings, on the drayage page: {terminal.range}.
                </p>
              </article>
            ))}
          </div>
          <p style={ledeStyle}>
            On the dock, the cross-dock page says the work is four steps.
            Before the freight arrives, the ASN or load list is in hand and
            the dock plan is sketched: which inbound door, which outbound
            doors, and which carriers are scheduled to pull. The cargo is
            staged for movement, not for storage. Inbound is unloaded onto
            a striped staging zone and piece-counted, or pallet-counted,
            against the ASN. A short, an over, or damage is flagged before
            the freight is blended into the sort. For a container, the{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning
            </Link>{" "}
            page is the unload: hand-unload at the warehouse, seal recorded
            against the bill of lading before it is broken, and a piece
            count as the freight crosses the dock. That page says a
            palletized, slip-sheet, or pre-stacked load can come out in an
            hour or two, and a floor-loaded 40-foot HC of mixed cartons
            typically takes most of a shift.
          </p>
          <p style={ledeStyle}>
            The sort on the cross-dock page is by SKU, by store, by route,
            by customer, by retailer DC, or a combination. Freight is
            labeled to the downstream WMS&apos;s spec and walked to the
            outbound staging lane for the carrier that is pulling it. The
            most common shape named there is a container in and a truck
            out: drayed from Wando Welch, NCT, or Leatherman, hand-unloaded
            at the dock, and moved directly to outbound staging for the
            carriers pulling that day. One handoff instead of three. When
            the carrier checks in, BOLs are generated and the outbound ASN
            goes to the receiving DC. Labeling on that page can follow the
            receiving party&apos;s routing guide — UCC-128 / GS1-128 case
            labels, pallet placards, an ASN (EDI 856) at tender, and BOLs
            in the format the carrier and the receiver expect. The cargo
            touches the floor, but it doesn&apos;t dwell. The clock on that
            page starts at the inbound gate and ends at the outbound seal.
          </p>
          <p style={ledeStyle}>
            Same-day when the inbound and outbound windows align — in the
            door, sorted, and out again before the next shift. When the
            outbound carrier does not pull until the following day, the
            freight is staged on the floor, not in rack, and tendered at
            the booked appointment. The facility page states peak
            throughput across both locations of 30 containers/day.
            Devanning, reworking, and cross-dock are scaled by product mix.
            Inventory moves between the two buildings as needed. The
            cross-dock page says both floors use the same WMS, the same
            crew, and the same phone number, {business.phoneDisplay}.
          </p>
          <p style={ledeStyle}>
            The empty goes back to the terminal. After the unload —
            same-day devan, bonded receipt, or a later pull — the drayage
            page says the empty is returned and the chassis is split back
            to the originating terminal. When free time is running out and
            the receiving DC cannot take the load yet, that page says
            pulling the container off the terminal and onto the
            warehouse&apos;s paper avoids per-diem and demurrage piling up
            at the steamship line&apos;s rate. The rate for the warehouse
            time is not printed here.
          </p>
          <p style={ledeStyle}>
            Cargo that is still in bond can move on that status. The
            drayage page says a Class 3 warehouse can take an in-bond
            container off the terminal and receive it onto the bonded floor
            without breaking the bond. The cross-dock page says the same
            for the handoff: when the inbound is in-bond and the outbound
            is also a bonded move — another bonded facility, or a
            re-export — the freight can be cross-docked under bond without
            breaking the status. What decides whether the bond carries
            through, or a formal entry is needed at receipt, is on the{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>{" "}
            page.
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
          <div style={eyebrow}>4 · When shippers use it</div>
          <h2 style={h2Style}>
            Four situations where the no-storage shape pays off.
          </h2>
          <p style={ledeStyle}>
            The{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross-dock page
            </Link>{" "}
            names retailer compliance windows, DC bypass, time-defined
            consolidations, and the port-direct devan and cross-dock. A
            time-defined consolidation, on that page, can combine LCL,
            less-than-truckload, parcel, and container loads into one
            outbound by a specific time. The port-direct case is listed on
            its own: container off the chassis, devanned on the dock,
            freight straight to outbound staging. That is the transload,
            and it pairs with drayage off the Port of Charleston.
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
              title="Retailer compliance windows"
              body="When the receiving big-box DC has a tight delivery window and the inbound from the port doesn't line up cleanly, cross-dock turns one big inbound into several appointment-perfect outbounds without paying for storage in between."
            />
            <CompareCard
              title="DC bypass"
              body="Cargo is already destined for known stores or regional DCs — sending it through your own warehouse first just adds touches. Cross-dock at the port instead, and outbound straight to the final stop."
            />
            <CompareCard
              title="Time-defined consolidations"
              body="Multiple inbounds (LCL, less-than-truckload, parcel, container loads) need to be combined into one outbound load by a specific time. The dock plan stays open until the last piece arrives, then the freight is sorted and tendered as a single move."
            />
            <CompareCard
              title="Port-direct devan + cross-dock"
              body="Container off the chassis, devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. Pairs naturally with the same-crew drayage and devan pattern."
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>5 · Ladson and Hanahan</div>
          <h2 style={h2Style}>
            The Charleston cross dock is at the warehouse, a short dray from
            the terminals.
          </h2>
          <p style={ledeStyle}>
            Cross-dock runs from both buildings named above.{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.city}
            </Link>{" "}
            is closer to the port terminals — the shortest drayage runs in
            our network. Both are on the{" "}
            <Link href={locationsPath} style={linkStyle}>
              locations
            </Link>{" "}
            page. The primary floor is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.facilityName}
            </Link>
            , {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}, {ladsonLocation.state}{" "}
            {ladsonLocation.postal}. The secondary floor is the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.facilityName}
            </Link>
            , {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}, {hanahanLocation.state}{" "}
            {hanahanLocation.postal}. Inventory moves between both buildings
            as needed. Same WMS, same crew, same phone number.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/drayage" style={linkStyle}>
              Drayage
            </Link>{" "}
            from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman is the inbound leg. From {ladsonLocation.street},{" "}
            {ladsonLocation.city}: {ladsonMiles}. From{" "}
            {hanahanLocation.street}, {hanahanLocation.city}: {hanahanMiles}.
            Both facilities sit within 25 miles of all three SC Ports
            Authority ocean terminals. The{" "}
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
            Send the routing guide, the inbound shape, and the outbound
            destinations. No rate is printed on this page. The{" "}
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
            The service page is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            . The port-direct handoff is{" "}
            <Link href="/services/transloading" style={linkStyle}>
              container transloading
            </Link>
            . The unload is{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            . The split is{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              Port of Charleston deconsolidation
            </Link>
            . The terminal move is{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>
            . Miles are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide. A number for a specific shipment starts at the{" "}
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
            Questions about cross docking at the Port of Charleston.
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
            Send the routing guide and the inbound shape.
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
            A rate is not printed on this page. The service page is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            . Quotes come from the documents on that shipment. Use the
            quote form or call {business.phoneDisplay}. Hours are{" "}
            {businessHours.display}.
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

function DriveLine({
  building,
  href,
  drive,
}: {
  building: string;
  href: string;
  drive: Drive;
}) {
  return (
    <div>
      <dt
        style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: colors.accent,
        }}
      >
        <Link href={href} style={{ color: colors.accent, textDecoration: "underline" }}>
          {building}
        </Link>
      </dt>
      <dd
        style={{
          margin: "4px 0 0",
          fontFamily: fonts.body,
          fontSize: 15,
          lineHeight: 1.5,
          color: colors.steel,
        }}
      >
        {drive.distance} — {drive.route}
      </dd>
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
