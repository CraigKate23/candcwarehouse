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
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// /services/fba-prep, /services/drayage, /services/devanning,
// /services/bonded-storage, /services/wms, /services/pick-pack,
// /services/cross-dock, /services/deconsolidation, /services/transloading,
// /facility, /faq, /locations/ladson-sc, /locations/hanahan-sc, and the
// terminals guide. Mile strings come from ladsonLocation.drives and
// hanahanLocation.drives. Combined ranges are the strings already printed
// on /services/drayage. No rate is printed here.

const PATH = fbaGuidePath;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

// 54 characters. Informational importer intent. The commercial page
// remains /services/fba-prep. `absolute` keeps the layout template from
// appending the name again.
const TITLE = "Importer Guide: Port of Charleston to Amazon FBA | C&C";
// 142 characters. Distinct from the FBA prep service snippet.
const DESCRIPTION =
  "How importers move Port of Charleston freight to Amazon FBA: inbound routes, piece-count, optional bond hold, discrepancies, and when to prep.";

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
        alt: "C&C Warehouse — importer guide for moving Port of Charleston freight to Amazon FBA from Ladson and Hanahan, SC",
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
    return `${drive.name} is ${drive.about}`;
  }).join(", ");
}

const ladsonMiles = buildingMiles(ladsonLocation.drives);
const hanahanMiles = buildingMiles(hanahanLocation.drives);

const RELATED: { href: string; label: string }[] = [
  { href: "/services/fba-prep", label: "Amazon FBA prep" },
  { href: "/services/drayage", label: "Drayage" },
  { href: "/services/devanning", label: "Container devanning in Charleston" },
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/wms", label: "WMS-tracked inventory" },
  { href: "/services/pick-pack", label: "Pick and pack" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: terminalsGuidePath, label: "Terminal distances" },
  { href: goGuidePath, label: "General Order cargo" },
  { href: "/quote", label: "Request a quote" },
];

const FAQ: { q: string; a: string }[] = [
  {
    q: "Which Port of Charleston terminals can you pick a container up from, and how far are the warehouses?",
    a: `Drayage is the short-haul container move between the SC Ports Authority terminals and the warehouse. Pickup is from Wando Welch, North Charleston Terminal (NCT), and Hugh K. Leatherman. Ranges for both buildings: Wando Welch ${PUBLISHED_RANGE["Wando Welch"]}, North Charleston Terminal ${PUBLISHED_RANGE.NCT}, and Hugh K. Leatherman ${PUBLISHED_RANGE.Leatherman}. From ${ladsonLocation.street}, ${ladsonLocation.city}: ${ladsonMiles}. From ${hanahanLocation.street}, ${hanahanLocation.city}: ${hanahanMiles}. Both buildings sit within 25 miles of all three ocean terminals.`,
  },
  {
    q: "What does the piece-count devan include before anything is prepped for FBA?",
    a: "Devanning is a hand-unload at the warehouse, with a piece-count audit and exception documentation against the bill of lading. The container is photographed and the seal number is recorded against the BOL before the seal is broken. Each carton, drum, or piece is counted as it crosses the dock. Shortages, overages, mis-marks, and damaged pieces are flagged, photographed, and noted. You get a signed piece-count tally, the exception list with photographs, and the original seal number, sent the same day the container is unloaded. An unload video is optional on request. Bonded containers can be devanned under bond into bonded inventory without breaking the bond. Timing depends on the load: a palletized, slip-sheet, or pre-stacked load can come out in an hour or two, and a floor-loaded 40-foot HC of mixed cartons typically takes most of a shift. Counts and damage notes are completed in that same window.",
  },
  {
    q: "Can the goods stay on bond before they are entered and sent to Amazon FBA?",
    a: "Yes. Bonded storage is voluntary: the importer or their broker elects to place cargo on bond. C&C is a CBP-designated Class 3 bonded warehouse, the importer's private bonded warehouse classification. Duty is owed when the cargo is withdrawn for US consumption, not while it sits. Under the standard CBP rule, cargo can remain up to five years from the date of importation. Bonded inventory is tracked at the SKU and lot level, and partial withdrawals are allowed, so some of a container can go to FBA while the rest stays on bond. Imported inventory can be held on bond and withdrawn in tranches as Amazon needs it, with duty deferred on the rest. Drayage can run as an in-bond move so that status carries from the terminal onto the bonded floor.",
  },
  {
    q: "What FBA prep work happens after the count?",
    a: "After the count, the prep line covers inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, and bundling. Amazon's prep rules are treated as production specs. Bags with a 5-inch or larger opening need a suffocation warning, barcodes must scan through the bag, and every unit needs its FNSKU. Oversize, heavy, and automotive product is accepted. Hazardous materials, cold-chain, and live animals are not. Inbound can be a container, LTL, or parcel. Forwarding is carton or pallet, labeled and tendered on Amazon partnered-carrier rates, with a signed tally the same day it ships. You create the shipment plan; the warehouse confirms the numbers match before anything ships. As of January 1, 2026, Amazon no longer labels, bags, or preps inventory at its US fulfillment centers, and inventory which does not arrive prepped does not qualify for damage reimbursement.",
  },
  {
    q: "How do I see inventory while it is in the warehouse?",
    a: `Counts live in a warehouse management system, not a spreadsheet. The importer portal is ${business.portalHost}. On-hand, aging, in-and-out activity, and bond status are pulled on demand. Bonded, General Order, and free cargo show under one logon, for both ${ladsonLocation.city} and ${hanahanLocation.city}. Lot and serial numbers are tracked when the product has them. Live counts and photos for the prep line are in that same customer portal. The phone number is still ${business.phoneDisplay} when the portal is not the right tool.`,
  },
  {
    q: "How do I get a price for drayage, devan, bond, or FBA prep?",
    a: `This page does not publish a rate. Use the quote form or call ${business.phoneDisplay}. Hours published on the site are ${businessHours.display}. Email is ${business.email}. Tell us what you sell and how it arrives, and you will have a quote the same day. New Amazon sellers can start with no setup fee and no monthly minimum. Per-unit pricing is tiered by monthly volume.`,
  },
  {
    q: "What should I have ready before inventory arrives for FBA prep?",
    a: "Have a packing list ready. Receipt is against that list, and exceptions are photographed as the crew goes. For a container, the bill of lading is the count of record, and the seal number is recorded against the BOL before the seal is broken. Say what you sell and whether the inbound is a container from the port, LTL from a supplier, or parcel. Confirm the product fits: oversize, heavy, and automotive product is accepted; hazardous materials, cold-chain, and live animals are not. If the importer or broker wants a Class 3 hold, say so before the container is pulled, because drayage can run as an in-bond move. You create the Amazon shipment plan. The more you can tell the warehouse up front, the tighter the quote. If you are not sure of a number, leave it blank.",
  },
  {
    q: "Can FBA inventory arrive by LTL or parcel instead of a container?",
    a: "Yes. Inbound can be a container from the port, LTL from a supplier, or parcel from anywhere. A container is drayed from Wando Welch, North Charleston Terminal, or Hugh K. Leatherman, then hand-unloaded with a piece-count audit. The container path is devan and prep in one facility. LTL and parcel are received against the packing list, with exceptions photographed as the crew goes — the same discipline as the devan piece-count audit. Sellable units are then prepped and forwarded from that facility.",
  },
  {
    q: "What happens if the count is short, units arrive damaged, or the product is oversized?",
    a: "Shortages, overages, mis-marks, and damaged pieces are flagged, photographed, and noted. On a container, that exception list goes out the same day with the signed piece-count tally and the original seal number. Photographed exceptions at unload are the cleanest evidence for a carrier or insurance claim. On the prep line, the receipt is against the packing list, and sellable units are what move forward. Oversize, heavy, and automotive product is accepted. Both buildings have 3,000+ racked pallet positions, plus floor-load space for oversized cargo. Hazardous materials, cold-chain, and live animals are not handled.",
  },
  {
    q: "Should I prep immediately, hold on bond, or use a different warehouse service?",
    a: "Prep immediately when sellable units are headed to Amazon and the importer is ready to enter them. For importers through Charleston, product is prepped the same week it clears. Hold on bond when the importer or broker elects a Class 3 hold: duty is owed when goods enter for consumption, not while they sit, and inventory can be withdrawn in tranches as Amazon needs it, with duty deferred on the rest. Use a different service when the job is not FBA prep. Pick and pack is orders to your customers or DCs. Cross-dock is freight in on one dock, sorted, and tendered back out without rack storage. Deconsolidation splits one inbound into outbound shipments by customer, store, or region. Transloading is the port-direct devan and cross-dock. Those jobs can run in the same building. They are booked as different work.",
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
      name: "Amazon FBA prep",
      item: `${SITE_URL}/services/fba-prep`,
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Port to Amazon FBA",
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

export default function PortOfCharlestonToAmazonFbaPage() {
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
              href="/services/fba-prep"
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Amazon FBA prep
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Port to Amazon FBA</span>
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
            From the Port of Charleston to Amazon FBA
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
            Terminal pickup, a piece-count unload, an optional bond hold, then
            prep and forwarding to Amazon.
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
            {business.name}, family-run since {business.foundedYear}, keeps
            two buildings in the Charleston metro. The primary building is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            , {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}. The secondary building is the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>
            , {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}. Together the buildings are 90,000+ sq ft. Both are US Customs
            Bonded: a CBP Class 3 bonded warehouse — an importer&apos;s
            private bonded warehouse — and a CBP-designated General Order
            facility. This walkthrough is for an importer whose freight is
            headed to Amazon FBA after it lands at the Port of Charleston,
            or after it arrives by LTL or parcel. The path covers{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>
            ,{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            , optional{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            , and{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>
            . A rate is not printed here. Use the{" "}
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
            <Fact label="Wando Welch" value={PUBLISHED_RANGE["Wando Welch"]} />
            <Fact label="North Charleston" value={PUBLISHED_RANGE.NCT} />
            <Fact label="Leatherman" value={PUBLISHED_RANGE.Leatherman} />
            <Fact label="Bond" value="Class 3, voluntary" />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>1 · Terminal pickup</div>
          <h2 style={h2Style}>Dray the container off the terminal.</h2>
          <p style={ledeStyle}>
            <Link href="/services/drayage" style={linkStyle}>
              Drayage
            </Link>{" "}
            is the short-haul between an ocean terminal and the
            warehouse. Pickup is from Wando Welch, North Charleston
            Terminal, and Hugh K. Leatherman. Once the container is
            available, the appointment is booked, the chassis is lined
            up (standard, tri-axle, or heavy-haul),
            and the move is dispatched so the cargo does not sit accruing
            per diem or demurrage. The driver pulls the container off the
            stack, takes possession, and confirms the seal is intact
            before leaving the gate. A seal anomaly is photographed and
            reported before transit, not after. Chassis are coordinated
            through CCM, Direct, and TRAC, plus heavy-haul chassis for
            overweight ocean containers. Split-and-return of the chassis
            to the originating terminal is part of that drayage scope.
          </p>
          <p style={ledeStyle}>
            The container comes to a dock door in Ladson or Hanahan. Both
            buildings publish drive distances, and both sit within 25
            miles of all three SC Ports Authority ocean terminals. See the{" "}
            <Link href="/facility" style={linkStyle}>
              facility
            </Link>{" "}
            overview. Hanahan is closer to the port terminals — the
            shortest drayage runs in the network. Per-building miles,
            including Inland Port Greer, are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              terminal distances
            </Link>{" "}
            guide. The ranges under each terminal below are the combined
            figures for both buildings.
          </p>
          <p style={ledeStyle}>
            Cargo that is not entering US commerce yet can move in bond.
            A Class 3 warehouse can take an in-bond container off the
            terminal and receive it onto the bonded floor without breaking
            the bond. After the unload — same-day devan, bonded receipt,
            or a later pull — the empty is returned and the chassis is
            split back to the originating terminal. If free time is
            running out, pulling the container off the terminal onto the
            warehouse&apos;s paper stops the steamship-line per-diem
            clock, and the cargo can sit on the bonded or general floor
            while destinations are sorted. The rate for that time is not
            printed here.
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
                  Both buildings: {terminal.range}.
                </p>
              </article>
            ))}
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
          <div style={eyebrow}>2 · Devanning</div>
          <h2 style={h2Style}>Unload it and audit the piece count.</h2>
          <p style={ledeStyle}>
            <Link href="/services/devanning" style={linkStyle}>
              Container devanning in Charleston
            </Link>{" "}
            is a hand-unload at the warehouse, not at the terminal, with a
            piece-count audit and exception documentation against the bill
            of lading. The container is photographed, and the seal number
            is recorded against the BOL before the seal is broken.
            Floor-loaded or palletized cargo comes out by hand. Each
            carton, drum, or piece is counted as it crosses the dock.
            There is no shortcut tally taken from a packing list.
          </p>
          <p style={ledeStyle}>
            Counts are reconciled in real time against the bill of lading.
            Shortages, overages, mis-marks, and damaged pieces are flagged,
            photographed, and noted on the unload report. What comes back
            is a signed piece-count tally reconciled against the BOL, the
            exception list with photographs, and the original seal number.
            That package is sent the same day the container is unloaded.
            An unload video is available on request. Cargo is then staged
            to rack, cross-docked to the outbound carrier, or palletized
            per the SOP. When the freight moves straight to outbound
            staging with no put-away, that handoff is the{" "}
            <Link href="/services/transloading" style={linkStyle}>
              transloading warehouse near the Port of Charleston
            </Link>
            . Freight headed to Amazon is a different next step: sellable
            units are prepped and forwarded from that facility.
          </p>
          <p style={ledeStyle}>
            How long the unload takes depends on how the container was
            loaded. A palletized, slip-sheet, or pre-stacked load can come
            out in an hour or two, and a floor-loaded 40-foot HC of mixed
            cartons typically takes most of a shift. Counts and damage
            notes are completed in that same window. Bonded containers can
            be devanned under bond into bonded inventory without breaking
            the bond. For freight that is going to Amazon, receipt is
            against the packing list, exceptions are photographed as the
            crew goes, and the discipline is the same as the devan
            piece-count audit. Sellable units are prepped and forwarded
            from that facility. The prep line itself is{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>3 · On bond, if you want it</div>
          <h2 style={h2Style}>Hold the goods before entry.</h2>
          <p style={ledeStyle}>
            This step is optional.{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              Bonded storage
            </Link>{" "}
            is voluntary: the importer or their broker elects to place
            cargo on bond. General Order is the other path, and it is
            involuntary — cargo that sits at the port unclaimed past the
            15-day window can be moved by CBP to a GO-designated
            facility. {business.name} handles both. This guide is the
            voluntary hold, used before freight becomes unclaimed. The
            involuntary path is the{" "}
            <Link href={goGuidePath} style={linkStyle}>
              General Order cargo guide
            </Link>
            .
          </p>
          <p style={ledeStyle}>
            Class 3 is the importer&apos;s private bonded warehouse
            classification. Imported merchandise can sit without import
            duty at arrival. Duty is owed when the cargo is withdrawn for
            US consumption, or not at all if it is re-exported under bond.
            Duty is owed when goods enter for consumption, not while they
            sit here. Under the standard CBP rule, cargo can remain up to
            five years from the date of importation.
          </p>
          <p style={ledeStyle}>
            Bonded inventory is tracked at the SKU and lot level, and CBP
            permits partial withdrawals against the original entry. Pull
            some of the freight and leave the rest on bond. That is the
            FBA use: hold imported inventory on bond and withdraw it in
            tranches as Amazon needs it, with duty deferred on the rest.
            The warehouse coordinates with the customs broker on entry,
            withdrawal, and re-export filings, and keeps the
            warehouse-side record CBP requires — receipt, location,
            withdrawal, and balance. When the importer is ready, the
            withdrawal is filed with CBP: pay duty and release for
            consumption, or re-export under bond.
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
          <div style={eyebrow}>4 · FBA prep</div>
          <h2 style={h2Style}>Inspect, label, bag, bundle, and forward.</h2>
          <p style={ledeStyle}>
            After the count,{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>{" "}
            covers inspection, FNSKU labeling, polybagging with
            suffocation warnings, bubble wrap, and bundling. Amazon&apos;s
            prep rules are treated as production specs. Bags with a
            5-inch or larger opening need a suffocation warning, barcodes
            must scan through the bag, and every unit needs its FNSKU.
          </p>
          <p style={ledeStyle}>
            As of January 1, 2026, Amazon no longer labels, bags, or
            preps inventory at its US fulfillment centers. Everything
            sent must arrive prepped, or it does not qualify for damage
            reimbursement. Amazon&apos;s own guidance to sellers is to
            prep it yourself or hire a third-party prep provider. For
            importers through Charleston, the product is prepped the same
            week it clears.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <PrepCard
              title="What gets prepped"
              body="Inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, and bundling. Oversize, heavy, and automotive product is accepted. Hazardous materials, cold-chain, and live animals are not."
            />
            <PrepCard
              title="How it can arrive"
              body="A container from the port, LTL from a supplier, or parcel. The container path is devan and prep in one facility."
            />
            <PrepCard
              title="How it leaves"
              body="Carton or pallet, labeled and tendered on Amazon partnered-carrier rates. You create the shipment plan. The warehouse confirms the numbers match before anything ships. A signed tally goes out the same day it ships."
            />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>5 · Visibility</div>
          <h2 style={h2Style}>Read the count in the portal.</h2>
          <p style={ledeStyle}>
            Receive, putaway, pick, and ship are tracked in a{" "}
            <Link href="/services/wms" style={linkStyle}>
              warehouse management system
            </Link>
            . Bonded, General Order, and free cargo show under one logon at{" "}
            <a href={business.portalUrl} style={linkStyle}>
              {business.portalHost}
            </a>
            . On-hand, aging, in-and-out activity, and bond status are
            pulled on demand. Lot and serial numbers are tracked when the
            product has them. Both the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            are on the system. Combined racked pallet positions across
            the two buildings are 3,000+, plus floor-load space for
            oversized cargo. The portal shows what is actually on hand.
          </p>
          <p style={ledeStyle}>
            Bond status travels with putaway, so bonded cartons are not
            mixed into a free-cargo pick face. That matters when part of
            a container is still on bond and part has been withdrawn for
            FBA. Live counts and photos are in the customer portal. The
            shipment plan is yours to create — the warehouse confirms
            the numbers match before anything ships. The phone number is
            still {business.phoneDisplay} when the portal is not the
            right tool.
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
          <div style={eyebrow}>6 · Before you ship</div>
          <h2 style={h2Style}>A pre-shipment checklist for FBA prep.</h2>
          <p style={ledeStyle}>
            Have these details ready before the freight arrives. The more
            you can tell us up front, the tighter the quote. If you are
            not sure of a number, leave it blank.
          </p>
          <ul
            style={{
              marginTop: 28,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gap: 12,
              maxWidth: 880,
            }}
          >
            <CheckItem
              title="Packing list"
              body="Receipt is against your packing list. Exceptions are photographed as the crew goes."
            />
            <CheckItem
              title="Bill of lading, for a container"
              body="The container is photographed, and the seal number is recorded against the BOL before the seal is broken. Each carton, drum, or piece is counted as it crosses the dock."
            />
            <CheckItem
              title="What you sell, and how it arrives"
              body="Inbound can be a container from the port, LTL from a supplier, or parcel from anywhere. Tell us what you sell and how it arrives, and you will have a quote the same day."
            />
            <CheckItem
              title="Product fit"
              body="Oversize, heavy, and automotive product is accepted. Hazardous materials, cold-chain, and live animals are not. If you are not sure whether your product fits, call and the warehouse will tell you straight."
            />
            <CheckItem
              title="Bond, if you want the hold"
              body="Bonded storage is voluntary: the importer or their broker elects to place cargo on bond. Say so before pickup if the container should move in bond from the terminal onto the bonded floor."
            />
            <CheckItem
              title="Amazon shipment plan"
              body="You create the shipment plan. The warehouse confirms the numbers match before anything ships. Every unit needs its FNSKU. Bags with a 5-inch or larger opening need a suffocation warning, and barcodes must scan through the bag."
            />
          </ul>
          <p style={ledeStyle}>
            New Amazon sellers can start with no setup fee and no monthly
            minimum. Per-unit pricing is tiered by monthly volume. A rate
            is not printed here. Use the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>
            , call {business.phoneDisplay}, or email {business.email}.
            Hours are {businessHours.display}.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>7 · Inbound routes</div>
          <h2 style={h2Style}>Container, LTL, or parcel.</h2>
          <p style={ledeStyle}>
            Freight headed to Amazon can arrive three ways. The receive
            discipline is the same: count against the packing list, and
            photograph exceptions as the crew goes. After that, sellable
            units are prepped and forwarded from the same facility.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <PrepCard
              title="Container from the port"
              body="Drayage from Wando Welch, North Charleston Terminal, or Hugh K. Leatherman is the inbound leg. The same crew that drayed the container can hand it straight to the unload. Devanning is a hand-unload with a piece-count audit against the bill of lading. The container path is devan and prep in one facility."
            />
            <PrepCard
              title="LTL from a supplier"
              body="LTL arrives from a supplier rather than off an ocean terminal. The warehouse receives against the packing list and photographs exceptions as it goes — the same discipline as the devan piece-count audit. Sellable units then move to the prep line."
            />
            <PrepCard
              title="Parcel from anywhere"
              body="Parcel inbound is received the same way: against the packing list, with exceptions photographed. Live counts and photos are in the customer portal. You still create the shipment plan before anything forwards to Amazon."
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
          <div style={eyebrow}>8 · Exceptions and oversized product</div>
          <h2 style={h2Style}>
            Discrepancies, damaged units, and oversized freight.
          </h2>
          <p style={ledeStyle}>
            Counts are reconciled against the bill of lading on a
            container, and against the packing list on the prep line.
            Shortages, overages, mis-marks, and damaged pieces are
            flagged, photographed, and noted. On a container unload, what
            comes back the same day is a signed piece-count tally, the
            exception list with photographs, and the original seal
            number. An unload video is available on request.
          </p>
          <p style={ledeStyle}>
            Photographed exceptions at unload are the cleanest evidence
            for a carrier or insurance claim. Catching damage later is
            harder. Sellable units are what move to the prep line.
            Inspection on that line is the same receipt: against the
            packing list, with exceptions photographed as the crew goes.
          </p>
          <p style={ledeStyle}>
            Oversize, heavy, and automotive product is accepted — auto
            parts, hardware, and industrial goods. Combined racked pallet
            positions across both buildings are 3,000+, plus floor-load
            space for oversized cargo. Hazardous materials, cold-chain,
            and live animals are not handled. Inventory moves between
            Ladson and Hanahan as needed. Same WMS, same crew, same phone
            number.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>9 · Bond hold or forward now</div>
          <h2 style={h2Style}>
            Tranche withdrawals versus immediate forwarding.
          </h2>
          <p style={ledeStyle}>
            Immediate forwarding is the path when sellable units are
            ready for Amazon and the importer is ready to enter them.
            For importers through Charleston, the product is prepped the
            same week it clears. Forwarding is carton or pallet, labeled
            and tendered on Amazon partnered-carrier rates, with a signed
            tally the same day it ships.
          </p>
          <p style={ledeStyle}>
            A bond hold is the other path, and it is voluntary. Duty is
            owed when goods enter for consumption, not while they sit
            here. CBP permits partial withdrawals against the original
            entry, so some of a container can go to FBA while the rest
            stays on bond. Hold imported inventory on bond and withdraw
            it in tranches as Amazon needs it, with duty deferred on the
            rest. Bonded inventory is tracked at the SKU and lot level.
            Bond status travels with putaway, so bonded cartons are not
            mixed into a free-cargo pick face.
          </p>
          <p style={ledeStyle}>
            Cargo can remain up to five years from the date of
            importation under the standard CBP rule. When the importer is
            ready, the withdrawal is filed with CBP: pay duty and release
            for consumption, or re-export under bond. The longer hold,
            and the warehouse-side record CBP requires, are on{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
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
          <div style={eyebrow}>10 · Which path to use</div>
          <h2 style={h2Style}>
            When to prep immediately, hold on bond, or use another service.
          </h2>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 14,
            }}
          >
            <PrepCard
              title="Prep immediately"
              body="Use the prep line when sellable units are headed to Amazon. Inspection, FNSKU labeling, polybagging, bubble wrap, and bundling happen after the count. For importers through Charleston, product is prepped the same week it clears. You create the shipment plan; the warehouse confirms the numbers match before anything ships."
            />
            <PrepCard
              title="Hold on bond"
              body="Use a Class 3 hold when the importer or broker elects to place cargo on bond and Amazon does not need all of it yet. Withdraw in tranches as Amazon needs the units, with duty deferred on the rest. Some of a container can go to FBA while the rest stays on bond."
            />
            <PrepCard
              title="Use another floor service"
              body="Pick and pack is your orders to your customers or DCs. Cross-dock is freight in on one dock, sorted, and tendered back out without rack storage. Deconsolidation splits one inbound into outbound shipments by customer, store, or region. Transloading is the port-direct devan and cross-dock. Those jobs can run in the same building. They are booked as different work from FBA prep."
            />
          </div>
          <p style={ledeStyle}>
            For the prep work itself — inspection, labeling, bagging,
            bundling, and forwarding — see{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>
            . Orders to your customers or DCs are{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              pick and pack fulfillment in Charleston, SC
            </Link>
            , booked as different work from this prep line.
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
          <h2 style={h2Style}>Related warehouse pages.</h2>
          <p style={ledeStyle}>
            Drayage,{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            , bonded storage, and{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>{" "}
            each have their own page. So do the two buildings, the
            published terminal miles, and the quote form.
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
          <h2 style={h2Style}>Questions on the port-to-FBA path.</h2>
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
            Send the container details when you want a number.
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
            Rates are not printed on this page. Use the quote form or call{" "}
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

function CheckItem({ title, body }: { title: string; body: string }) {
  return (
    <li
      style={{
        background: colors.paper,
        border: `1px solid ${colors.line}`,
        borderRadius: 12,
        padding: "16px 18px",
      }}
    >
      <h3
        style={{
          fontFamily: fonts.heading,
          fontSize: 17,
          fontWeight: 700,
          color: colors.ink,
          margin: 0,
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
    </li>
  );
}

function PrepCard({ title, body }: { title: string; body: string }) {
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
