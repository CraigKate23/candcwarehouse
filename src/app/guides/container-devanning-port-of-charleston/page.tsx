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
  devanningGuidePath,
  eyebrow,
  fbaGuidePath,
  fonts,
  goGuidePath,
  hanahanLocation,
  ladsonLocation,
  locationsPath,
  terminalsGuidePath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// /services/devanning, /services/transloading, /services/cross-dock,
// /services/deconsolidation, /services/bonded-storage,
// /services/general-order, /services/drayage, /facility, /faq, /quote,
// /contact, and the location pages. Mile strings come from
// ladsonLocation.drives and hanahanLocation.drives. Combined ranges are
// the strings already printed on /services and /services/drayage.
// No rate, fee, turnaround, or capacity figure is added here.

const PATH = devanningGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

const TITLE = "Container Devanning at the Port of Charleston | C&C";
const DESCRIPTION =
  "Container devanning in Charleston, SC: unloading a sealed container to a signed tally, with a piece-count audit. No rate is published.";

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
        alt: "C&C Warehouse — guide to container devanning at the Port of Charleston, in Ladson and Hanahan, SC",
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

const STEPS: { n: string; title: string; body: string }[] = [
  {
    n: "01",
    title: "Container delivered to dock",
    body: "The container is drayed straight from Wando Welch, North Charleston Terminal, or Hugh K. Leatherman to a dock door. It is sealed, photographed, and the seal number is recorded against the bill of lading before the seal is broken.",
  },
  {
    n: "02",
    title: "Hand-unload, piece by piece",
    body: "Crew unloads floor-loaded or palletized cargo by hand. Each carton, drum, or piece is counted as it crosses the dock — no shortcut tallies from a packing list.",
  },
  {
    n: "03",
    title: "Audit against the bill of lading",
    body: "Counts are reconciled in real time against the bill of lading. Shortages, overages, mis-marks, and damaged pieces are flagged, photographed, and noted on the unload report.",
  },
  {
    n: "04",
    title: "Signed tally",
    body: "Cargo is staged to rack, cross-docked to the outbound carrier, or palletized per the SOP. A signed piece-count tally, the exception list with photographs, and the original seal number go out the same day the container is unloaded.",
  },
];

const RELATED: { href: string; label: string }[] = [
  { href: "/services/devanning", label: "Container devanning in Charleston" },
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/general-order", label: "General Order" },
  { href: "/services/transloading", label: "Container transloading" },
  { href: "/services/cross-dock", label: "Cross-dock" },
  { href: "/services/deconsolidation", label: "Container deconsolidation" },
  { href: "/services/fba-prep", label: "Amazon FBA prep in Charleston, SC" },
  { href: fbaGuidePath, label: "Port of Charleston to Amazon FBA" },
  { href: "/services/drayage", label: "Drayage" },
  { href: locationsPath, label: "Locations" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: "/quote", label: "Request a quote" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "What is container devanning in Charleston, SC?",
    a: `Devanning, sometimes called stripping or destuffing, is unloading an ocean container at a warehouse rather than at the port terminal. Container unloading in Charleston, SC is that warehouse unload. At ${business.name}, devanning specifically means a hand-unload with a piece-count audit and exception documentation against the bill of lading. The work runs from a sealed container to a signed tally: the seal number is recorded against the bill of lading before the seal is broken, and a signed piece-count tally with exception photos goes out the same day the container is unloaded. The company is ${business.legalName}, family-run since ${business.foundedYear}. The primary building is ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The secondary building is ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}.`,
  },
  {
    q: "How does a devan go from a sealed container to a signed tally?",
    a: "The container is drayed straight from Wando Welch, North Charleston Terminal, or Hugh K. Leatherman to a dock door. It is sealed, photographed, and the seal number is recorded against the bill of lading before the seal is broken. The crew unloads floor-loaded or palletized cargo by hand. Each carton, drum, or piece is counted as it crosses the dock — no shortcut tallies from a packing list. Counts are reconciled in real time against the bill of lading. Shortages, overages, mis-marks, and damaged pieces are flagged, photographed, and noted on the unload report. Cargo is then staged to rack, cross-docked to the outbound carrier, or palletized per the SOP. A signed piece-count tally, the exception list with photographs, and the original seal number go out the same day the container is unloaded. A palletized, slip-sheet, or pre-stacked load can come out in an hour or two. A floor-loaded 40-foot HC of mixed cartons typically takes most of a shift. Counts and damage notes are completed in the same window. The same crew handles drayage, the devan, and disposition, so the count and the chain-of-custody documentation come from one party, not three handoffs.",
  },
  {
    q: "When do you devan instead of transload, cross-dock, or deconsolidate?",
    a: "Devanning is the hand-unload itself, with a piece-count audit against the bill of lading. The seal number is recorded against the bill of lading before the seal is broken, and each carton, drum, or piece is counted as it crosses the dock. After that count, cargo can be staged to rack, cross-docked to an outbound carrier, or palletized per the SOP. Cross-dock is about speed: freight in one side and out the other, often the same day, with little or no dwell. Transloading is the port-direct version of that cross-dock. The container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. Deconsolidation is the split. One master bill becomes several outbound shipments, each with its own house bill of lading, by customer, by store, or by region. Floor-loaded freight is devanned and piece-counted first, then sorted to destination. Palletized freight is broken down only as far as the manifest requires. A load can be deconsolidated and then cross-docked, or it can sit until each destination is ready.",
  },
  {
    q: "Can bonded cargo and General Order cargo be devanned?",
    a: `Bonded cargo, yes, under bond. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — so bonded containers can be devanned under bond into bonded inventory without breaking the bond. A Class 3 warehouse can take an in-bond container off the terminal and receive it onto the bonded floor without breaking the bond. Duty is owed when the cargo is withdrawn for US consumption, or not at all if it is re-exported under bond. General Order is a different status. It is not bonded storage. General Order is what happens when freight goes unclaimed. ${business.name} is also a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. Receipt of that freight is under GO documentation. The same crew that receives General Order freight can devan it. General Order freight that cannot legally roll inland in one box can be devanned and redistributed the same way any overweight ocean container is reworked. After CBP authorizes release, the freight can go to the importer, to a truck, or into another service on the floor such as devanning, bonded storage, or cross-dock.`,
  },
  {
    q: "How far is the unload from the Port of Charleston terminals?",
    a: `Container devanning in Charleston, SC is done at two buildings. The primary building is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The secondary building is the ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. ${hanahanLocation.city} is closer to the port terminals — the shortest drayage runs in our network. The container is drayed from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman, then hand-unloaded with a piece-count audit and a signed tally. From ${ladsonLocation.street}, ${ladsonLocation.city}: ${ladsonMiles}. From ${hanahanLocation.street}, ${hanahanLocation.city}: ${hanahanMiles}. Ranges printed for both buildings: Wando Welch ${PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal ${PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman ${PUBLISHED_RANGE.Leatherman}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals. Peak throughput is 30 containers/day, scaled by container type and product mix.`,
  },
  {
    q: "What should I send for a devanning quote, and is a rate published?",
    a: `No rate is published on this page. The devanning page asks for the bill of lading and the ETA. The quote page says the more you can tell us up front, the tighter the quote, and if you are not sure of a number, leave it blank. Most quote requests, on that page, come back the same business day. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}.`,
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
      name: "Devanning",
      item: `${SITE_URL}/services/devanning`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Container devanning",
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

export default function ContainerDevanningGuidePage() {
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
              href="/services/devanning"
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Devanning
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Container devanning</span>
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
            What container devanning is at the Port of Charleston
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
            Hand-unload an ocean container at the warehouse, with a
            piece-count audit against the bill of lading.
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
            From a sealed container to a signed tally, with exception
            photos. Container devanning in Charleston, SC is container
            unloading at the warehouse rather than at the port terminal.
            It is sometimes called stripping or destuffing. At{" "}
            {business.name}, that unload is a hand-unload with a piece-count
            audit and exception documentation against the bill of lading.{" "}
            {business.name}, family-run since {business.foundedYear}, keeps
            two buildings in the Charleston metro. The company is{" "}
            {business.legalName}. The primary building is the{" "}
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
            General Order facility. This guide explains container devanning
            at the Port of Charleston. The service page is{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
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
            <Fact label="Method" value="Hand-unload, piece-count" />
            <Fact label="Record" value="Signed tally + photos" />
            <Fact label="Peak" value="30 containers/day" />
            <Fact label="Bond" value="Class 3 — devan under bond" />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>1 · What it is</div>
          <h2 style={h2Style}>From a sealed container to a signed tally.</h2>
          <p style={ledeStyle}>
            Devanning, sometimes called stripping or destuffing, is
            unloading an ocean container at a warehouse rather than at the
            port terminal. Container unloading in Charleston, SC is that
            warehouse unload. On the{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning
            </Link>{" "}
            page, the unload specifically means a hand-unload with a
            piece-count audit and exception documentation against the bill
            of lading. The container is photographed, and the seal number
            is recorded against the bill of lading before the seal is
            broken. Each carton, drum, or piece is counted as it crosses
            the dock. The same crew handles drayage, the devan, and
            disposition, so the count and the chain-of-custody
            documentation come from one party, not three handoffs.
          </p>
          <p style={ledeStyle}>
            A palletized, slip-sheet, or pre-stacked load can come out in
            an hour or two. A floor-loaded 40-foot HC of mixed cartons
            typically takes most of a shift. Counts and damage notes are
            completed in the same window. Cargo handled is general
            merchandise — palletized goods, floor-loaded cartons,
            automotive parts, consumer goods, industrial equipment, drums
            and totes. Hazardous materials, cold-chain, and live animals
            are not handled. Peak throughput is 30 containers/day, scaled
            by container type and product mix. Optional unload video on
            request. No rate is printed on this page.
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
            Devanning, transloading, cross-dock, and deconsolidation.
          </h2>
          <p style={ledeStyle}>
            These words sit next to each other on the site, and they are
            not interchangeable.{" "}
            <Link href="/services/devanning" style={linkStyle}>
              Devanning
            </Link>{" "}
            is the unload. Floor-loaded cargo has to come out by hand. When
            the count on the bill of lading is the count of record for
            customs, claims, or downstream invoicing, a documented
            piece-count audit at devan is the right place to catch a
            discrepancy. Photographed exceptions at devan are the cleanest
            evidence for a carrier or insurance claim. After the
            count, cargo can be staged to rack, cross-docked to an outbound
            carrier, or palletized per the SOP. A mixed-SKU or multi-PO
            container can be sorted as it is unloaded so each SKU lands on
            its own pallet or rack location.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/cross-dock" style={linkStyle}>
              Cross-dock
            </Link>{" "}
            is about speed: freight in one side and out the other, often
            the same day, with little or no dwell. The cargo touches the
            warehouse floor, but it doesn&apos;t dwell.{" "}
            <Link href="/services/transloading" style={linkStyle}>
              Container transloading
            </Link>{" "}
            is the port-direct version of that cross-dock. The container
            comes off the chassis, is devanned on the dock, and the freight
            moves straight to outbound staging — no put-away, no rack pull,
            no second touch. When the freight moves straight to outbound
            staging with no put-away, that handoff is transloading. Storage
            is the other path. The facility page states 3,000+ racked pallet
            positions across both buildings, plus floor-load capacity for
            oversized cargo. That rack is for freight that is put away.
            Transloading does not use it.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/deconsolidation" style={linkStyle}>
              Deconsolidation
            </Link>{" "}
            is the split. One inbound container or trailer becomes multiple
            outbound shipments — by customer, by store, or by region. One
            master bill becomes several house bills of lading. Floor-loaded
            freight is devanned and piece-counted first, then sorted to
            destination. Palletized freight is broken down only as far as
            the manifest requires. A load can be deconsolidated and then
            cross-docked, or it can sit until each destination is ready.
            Devanning is the hand-unload and the piece count. Deconsolidation
            is the split into separate outbound shipments.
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
              title="Devanning"
              body="Hand-unload and piece-count at the warehouse. The seal number is recorded against the bill of lading before it is broken. After the count, cargo can go to rack, to a cross-dock, or onto pallets."
            />
            <CompareCard
              title="Transloading"
              body="Port-direct cross-dock: off the chassis, devanned on the dock, straight to outbound staging. No put-away, no rack pull, no second touch."
            />
            <CompareCard
              title="Cross-dock"
              body="In one side and out the other, often the same day, with little or no dwell. A load can be deconsolidated and then cross-docked, or it can sit until each destination is ready."
            />
            <CompareCard
              title="Deconsolidation"
              body="The split of one inbound into several house bills of lading, by customer, store, or region. Floor-loaded freight is piece-counted first, then sorted."
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · Bond and General Order</div>
          <h2 style={h2Style}>
            Bonded cargo can be devanned under bond. General Order is a
            different status.
          </h2>
          <p style={ledeStyle}>
            {business.name} is a CBP Class 3 bonded warehouse — an
            importer&apos;s private bonded warehouse — and a CBP-designated
            General Order facility in {ladsonLocation.city} and{" "}
            {hanahanLocation.city}. Those are two different statuses.{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              Bonded storage
            </Link>{" "}
            is voluntary: the importer or the broker elects to place cargo
            on bond. Bonded containers can be devanned under bond into
            bonded inventory without breaking the bond. The{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            page says a Class 3 warehouse can take an in-bond container off
            the terminal and receive it onto the bonded floor without
            breaking the bond. Duty is owed when the cargo is withdrawn for
            US consumption, or not at all if it is re-exported under bond.
            Under the standard CBP rule on the bonded page, bonded cargo can
            remain up to five years from importation.
          </p>
          <p style={ledeStyle}>
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>{" "}
            is not bonded storage. It is what happens when freight goes
            unclaimed. The window carriers and brokers plan around is 15
            days at the port. Receipt is under GO documentation, and the
            move is coordinated with the carrier and CBP. The same crew
            that receives General Order freight can devan it. General Order
            freight that cannot legally roll inland in one box can be
            devanned and redistributed the same way any overweight ocean
            container is reworked. After CBP authorizes release, the freight
            can go to the importer, to a truck, or into another service on
            the floor such as devanning, bonded storage, or cross-dock. The
            longer walkthrough of that status is the{" "}
            <Link href={goGuidePath} style={linkStyle}>
              General Order cargo
            </Link>{" "}
            guide.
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
              title="Under bond"
              body="Class 3. Bonded containers can be devanned under bond into bonded inventory without breaking the bond. An in-bond container can come off the terminal onto the bonded floor without breaking the bond."
            />
            <CompareCard
              title="General Order"
              body="Not bonded storage. Unclaimed freight, received under GO documentation. The same crew can devan it. An overweight that cannot legally roll inland in one box can be devanned and redistributed."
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
            The unload is at the warehouse, a short dray from the terminals.
          </h2>
          <p style={ledeStyle}>
            Container devanning in Charleston, SC runs from both buildings
            named above.{" "}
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
            {hanahanLocation.postal}.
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
            guide. The ranges under each terminal below are the ones the
            drayage page prints for both buildings.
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
            Send the bill of lading and the ETA. No rate is printed on this
            page. The{" "}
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

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>Related pages</div>
          <h2 style={h2Style}>The pages this walkthrough is drawn from.</h2>
          <p style={ledeStyle}>
            The service page is{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            . The voluntary hold is{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            . Unclaimed freight is{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>
            . The port-direct handoff is{" "}
            <Link href="/services/transloading" style={linkStyle}>
              container transloading
            </Link>
            . Freight in one side and out the other is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross-dock
            </Link>
            . Sellable units headed to Amazon after the count can continue
            as{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>
            . The importer walkthrough is the{" "}
            <Link href={fbaGuidePath} style={linkStyle}>
              Port of Charleston to Amazon FBA
            </Link>{" "}
            guide. Both buildings are the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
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

      <section
        style={{
          padding: "56px 0 24px",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>FAQ</div>
          <h2 style={h2Style}>
            Questions about container devanning in Charleston.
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
            Send the bill of lading and the ETA.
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
            A rate is not printed on this page. Send the bill of lading and
            the ETA. The devanning page says the warehouse will quote the
            unload, the audit, and the disposition. Use the quote form or
            call{" "}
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
