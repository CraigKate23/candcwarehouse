import type { Metadata } from "next";
import Link from "next/link";
import { HanahanLink } from "../../components/HanahanLink";
import { LadsonLink } from "../../components/LadsonLink";
import {
  CardGrid,
  FactStrip,
  FaqList,
  JsonLd,
  ServiceClose,
  ServiceHero,
  StepGrid,
  breadcrumbJsonLd,
  faqJsonLd,
} from "../../components/service-blocks";
import {
  business,
  colors,
  container,
  eyebrow,
  fbaGuidePath,
  fonts,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
  transloadGuidePath,
  crossDockGuidePath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// this page's prior copy, /services, /services/transloading,
// /guides/transloading-port-of-charleston, /services/devanning,
// /services/drayage, /services/deconsolidation, /services/bonded-storage,
// /services/pick-pack, /services/fba-prep, /facility, /faq, /3pl-charleston-sc,
// and the location constants. No rate, fee, turn time, capacity,
// certification, or customer is added.

const PATH = "/services/cross-dock";
// 58 characters. The query leads, then Port of Charleston, then "| C&C".
// `absolute` keeps the layout template from appending the business name.
const TITLE = "Cross Docking in Charleston, SC | Port of Charleston | C&C";
// 156 characters. Same lead phrase, then the two buildings and the terminals.
const DESCRIPTION =
  "Cross Docking in Charleston, SC, near the Port of Charleston. Same-day sort and tender at Ladson and Hanahan. Drayage from Wando Welch, NCT, and Leatherman.";

const linkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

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
        alt: "C&C Warehouse — cross docking in Charleston, SC near the Port of Charleston",
      },
    ],
  },
};

type PublishedDrive = {
  label: string;
  name: string;
  distance: string;
  about: string;
  route: string;
};

function oceanDrives(drives: readonly PublishedDrive[]) {
  return drives.filter((drive) => drive.label !== "Inland Port Greer");
}

function driveSentence(drive: PublishedDrive) {
  const route = drive.route.endsWith(".")
    ? drive.route.slice(0, -1)
    : drive.route;
  return `${drive.name} is ${drive.about}, ${route}`;
}

function oceanSentence(drives: readonly PublishedDrive[]) {
  return oceanDrives(drives).map(driveSentence).join(". ");
}

function publishedDrive(drives: readonly PublishedDrive[], label: string) {
  const drive = drives.find((item) => item.label === label);
  if (!drive) {
    throw new Error(`Missing published drive for ${label}`);
  }
  return drive;
}

const hanahanWando = publishedDrive(hanahanLocation.drives, "Wando Welch");
const hanahanNct = publishedDrive(hanahanLocation.drives, "NCT");
const hanahanLeatherman = publishedDrive(hanahanLocation.drives, "Leatherman");
const ladsonWando = publishedDrive(ladsonLocation.drives, "Wando Welch");
const ladsonNct = publishedDrive(ladsonLocation.drives, "NCT");
const ladsonLeatherman = publishedDrive(ladsonLocation.drives, "Leatherman");

const SPEED_ANSWER =
  "Same-day when the inbound and outbound windows align — the cargo is in the door, sorted, and out again before the next shift. When the outbound carrier doesn't pull until the following day we stage on the floor (not in rack) and tender at the booked appointment. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix.";

const WHERE_ANSWER = `Cross-dock runs from both buildings. The primary floor is the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}. The ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} is closer to the port terminals — the shortest drayage runs in our network. Inventory moves between both buildings as needed. Same WMS, same crew, same phone number.`;

const PORT_ANSWER = `Yes. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg into either building. Published drive distances from Hanahan: ${oceanSentence(hanahanLocation.drives)}. From Ladson: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const DISTANCE_ANSWER = `Published drive distances from the ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state}: ${oceanSentence(hanahanLocation.drives)}. From the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const CLOSER_ANSWER = `Hanahan. That building is closer to the port terminals — the shortest drayage runs in our network. Hugh K. Leatherman is ${hanahanLeatherman.about} — the closest terminal to the Hanahan facility. North Charleston Terminal is ${hanahanNct.about}. Wando Welch is ${hanahanWando.about}. Ladson is the primary building, with published runs of ${ladsonWando.about} to Wando Welch, ${ladsonNct.about} to North Charleston Terminal, and ${ladsonLeatherman.about} to Hugh K. Leatherman.`;

const TRANSLOAD_WHAT =
  "Container transloading in Charleston is the port-direct devan and cross-dock. The container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. It pairs with the same-crew drayage and devan pattern. The cargo touches the warehouse floor, but it doesn't dwell.";

const TRANSLOAD_WHERE = `Transloading runs from both buildings. The primary floor is the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}. The ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} is closer to the port terminals — the shortest drayage runs in our network. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg. Same-day when the inbound and outbound windows align. When the outbound carrier doesn't pull until the following day we stage on the floor (not in rack) and tender at the booked appointment. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix. When the inbound is in-bond and the outbound is also a bonded move, we can cross-dock under bond without breaking the status.`;

const INVOLVES_ANSWER = `Cross docking in Charleston, SC is freight in on one dock, sorted, and tendered back out on another dock without being put away into rack storage. It runs at both buildings near the Port of Charleston. The primary floor is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}, is closer to the port terminals — the shortest drayage runs in the network. Before the inbound arrives, the ASN or load list is in hand and the dock plan names the inbound door, the outbound doors, and the carriers scheduled to pull. Inbound is unloaded onto a striped staging zone and piece-counted or pallet-counted against the ASN. Short, over, and damage are flagged before the cargo is blended into the sort. Freight is then sorted by SKU, store, route, customer, or retailer DC, labeled to the downstream WMS spec, and walked to the outbound staging lane. The outbound carrier checks in, BOLs are generated, and the outbound ASN goes to the receiving DC at tender. The cargo touches the floor, and it does not dwell.`;

const CONNECT_ANSWER =
  "Drayage is the inbound leg from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman into either building. The same crew that drayed the container can hand it straight to the unload. Devanning is the hand-unload of an ocean container at the warehouse, with a piece-count audit against the bill of lading. After that count, freight can go to a rack, to an outbound carrier, or onto pallets. Straight to outbound staging, with no put-away and no rack pull, is transloading — the port-direct version of this cross-dock. The container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging.";

const DIFFERENT_ANSWER =
  "Deconsolidation is the split. One master bill becomes several outbound shipments, each on its own house BOL, by customer, store, or region. A load can be deconsolidated and then cross-docked, or it can sit until each destination is ready. Pick and pack pulls stock from the rack — each, inner, case, or pallet — packs it to the order spec, and tenders it parcel or LTL. Cross-dock freight is staged for movement and is not put away into that rack. Amazon FBA prep is inspection, FNSKU labeling, polybagging, and forwarding to Amazon's network. That work is booked as different work from pick and pack, and both can run in the same building. Neither is this cross-dock.";

const RACK_ANSWER =
  "No. Cross-dock cargo is staged for movement, not for storage. Same-day when the inbound and outbound windows align. When the outbound carrier does not pull until the following day, the freight is staged on the floor, not in the rack, and tendered at the booked appointment. The facility page states 3,000+ racked pallet positions across both buildings, plus floor-load capacity for oversized cargo. That rack is for freight that is put away.";

const DEFINITION_ANSWER =
  "Cross-docking is when freight comes in on one dock, gets sorted and immediately tendered back out on another dock — without being put away into rack storage in between. The cargo touches the warehouse floor, but it doesn't dwell. It's the right shape when transit time matters more than storage cost.";

const SORT_ANSWER =
  "By SKU, by store, by route, by customer, by retailer DC, or any combination — whatever the downstream system needs to receive cleanly. Pallet labels, carton labels, and BOLs come out in the format your receiving WMS expects, and ASNs fire to the receiving DC at tender so the dock door knows what's on the way.";

const CONTAINER_ANSWER =
  "Yes — that's the most common shape. The container is drayed from Wando Welch, NCT, or Leatherman, hand-unloaded at the dock, and the freight moves directly to outbound staging for the carriers pulling that day. One handoff instead of three.";

const LABEL_ANSWER =
  "Yes. We work to the receiving party's routing guide — UCC-128 / GS1-128 case labels, pallet placards, ASN (EDI 856) firing to the receiving DC at tender, and BOLs in the format the carrier and the receiver expect. If your retailer has a specific compliance manual, share it before the first load and we'll build the dock plan against it.";

const BOND_ANSWER =
  "Yes — when the inbound is in-bond and the outbound is also a bonded move (e.g. headed to another bonded facility or for re-export), we can cross-dock under bond without breaking the status.";

const FAQ: { q: string; a: string }[] = [
  {
    q: "What does cross docking in Charleston, SC involve?",
    a: INVOLVES_ANSWER,
  },
  {
    q: "What is the distance from the Charleston cross dock to the Port of Charleston terminals?",
    a: DISTANCE_ANSWER,
  },
  {
    q: "How does cross docking connect to devanning, drayage, and transloading?",
    a: CONNECT_ANSWER,
  },
  {
    q: "How is cross docking different from deconsolidation, pick and pack, and Amazon FBA prep?",
    a: DIFFERENT_ANSWER,
  },
  {
    q: "Does cross-dock freight go into rack storage?",
    a: RACK_ANSWER,
  },
  {
    q: "What is cross-docking?",
    a: DEFINITION_ANSWER,
  },
  {
    q: "What is container transloading in Charleston?",
    a: TRANSLOAD_WHAT,
  },
  {
    q: "Can you transload a container from the Port of Charleston?",
    a: `Yes. ${TRANSLOAD_WHERE}`,
  },
  {
    q: "How fast can you turn a cross-dock?",
    a: SPEED_ANSWER,
  },
  {
    q: "What sort criteria can you handle?",
    a: SORT_ANSWER,
  },
  {
    q: "Can the cargo come in by container and go out by truck?",
    a: CONTAINER_ANSWER,
  },
  {
    q: "Can you handle retailer-compliant labeling and ASNs?",
    a: LABEL_ANSWER,
  },
  {
    q: "Can cross-dock cargo stay in bond?",
    a: BOND_ANSWER,
  },
  {
    q: "Where do you cross-dock in Charleston, SC?",
    a: WHERE_ANSWER,
  },
  {
    q: "Can you cross-dock freight from the Port of Charleston?",
    a: PORT_ANSWER,
  },
  {
    q: "Which building is closer to the Port of Charleston for a cross-dock?",
    a: CLOSER_ANSWER,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://www.candcwarehouse.com${PATH}#service`,
  serviceType: "Cross-Dock Services",
  name: "Cross Docking in Charleston, SC",
  alternateName: [
    "Charleston cross dock",
    "Cross docking Charleston SC",
    "Cross Docking in Charleston, SC near the Port of Charleston",
  ],
  description: DESCRIPTION,
  url: `https://www.candcwarehouse.com${PATH}`,
  provider: { "@id": "https://www.candcwarehouse.com/#localbusiness" },
  areaServed: [
    { "@type": "City", name: "Ladson" },
    { "@type": "City", name: "Hanahan" },
    { "@type": "City", name: "Charleston" },
    { "@type": "City", name: "North Charleston" },
    { "@type": "City", name: "Mount Pleasant" },
    { "@type": "AdministrativeArea", name: "South Carolina" },
  ],
  audience: {
    "@type": "BusinessAudience",
    name: "Importers, freight forwarders, and customs brokers using the Port of Charleston",
  },
};

export default function CrossDockPage() {
  return (
    <>
      <JsonLd id="service-jsonld" data={serviceJsonLd} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />
      <JsonLd id="breadcrumb-jsonld" data={breadcrumbJsonLd("Cross-dock", PATH)} />

      <ServiceHero
        crumb="Cross-dock"
        eyebrowText="Near the Port of Charleston"
        title="Cross Docking in Charleston, SC"
        slogan="In one dock, sorted on the floor, out the other side."
        lede={
          <>
            Cross docking in Charleston, SC runs near the Port of Charleston
            at the <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink>. Freight comes
            in on one dock, is sorted on the floor, and is tendered back out
            without being put away into rack storage. Inbound{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            is from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The port-direct version — container off the chassis,
            devanned on the dock, straight to outbound staging — is the{" "}
            <Link href="/services/transloading" style={linkStyle}>
              transloading warehouse near the Port of Charleston, SC
            </Link>
            . {business.name} has been family-run since {business.foundedYear}.
            The same floors are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            . A longer walkthrough of what cross docking is at the Port of
            Charleston is the{" "}
            <Link href={crossDockGuidePath} style={linkStyle}>
              Port of Charleston cross docking
            </Link>{" "}
            guide.
          </>
        }
      />

      <FactStrip
        items={[
          { label: "Turn time", value: "Same-day when windows align" },
          { label: "Sort criteria", value: "SKU · store · route · DC" },
          { label: "Documentation", value: "Labels · BOLs · ASNs" },
          { label: "Bond status", value: "Carries through when both legs are bonded" },
        ]}
      />

      <section
        id="what-cross-docking-involves"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>On this floor</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 760,
            }}
          >
            What cross docking in Charleston, SC involves at this facility.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            {INVOLVES_ANSWER}
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            Same-day when the inbound and outbound windows align. When the
            outbound carrier does not pull until the following day, the freight
            is staged on the floor, not in the rack, and tendered at the booked
            appointment. The hand-unload that feeds a container cross-dock is{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            .
          </p>
        </div>
      </section>

      <StepGrid
        eyebrowText="How it works"
        title="From inbound gate to outbound seal in four steps."
        lede="Cross-dock isn't put-away in a hurry — it's a different dock plan from the start. Cargo is staged for movement, sort criteria are loaded before the inbound arrives, and the outbound carriers are sequenced against the sort."
        steps={[
          {
            n: "01",
            title: "Pre-receipt + dock plan",
            body: "Before the inbound arrives, we ingest the ASN or load list and sketch the dock plan — which inbound door it lands on, which outbound doors the sort flows toward, and which carriers are scheduled to pull when. The cargo is staged for movement, not for storage.",
          },
          {
            n: "02",
            title: "Receive + count",
            body: "Inbound is unloaded onto a striped staging zone, piece-counted (or pallet-counted, depending on the format) against the ASN, and any short / over / damage is flagged immediately — before the cargo gets blended into the sort.",
          },
          {
            n: "03",
            title: "Sort to outbound",
            body: "Cargo is sorted live to the destination criteria — by SKU, by store, by route, by customer, by retailer DC — labeled to the downstream WMS's spec, and walked across the dock to the outbound staging lane for the carrier that's pulling it.",
          },
          {
            n: "04",
            title: "Tender + ASN out",
            body: "Outbound carrier checks in, we generate the BOLs, fire the outbound ASN to the receiving DC, and the load leaves. Cargo touches our floor, but it doesn't dwell — clock starts at the inbound gate, ends at the outbound seal.",
          },
        ]}
      />

      <CardGrid
        tone="deep"
        eyebrowText="When cross-dock earns its keep"
        title="Four situations where the no-storage shape pays off."
        items={[
          {
            label: "Retailer compliance windows",
            body: "When the receiving big-box DC has a tight delivery window and the inbound from the port doesn't line up cleanly, cross-dock turns one big inbound into several appointment-perfect outbounds without paying for storage in between.",
          },
          {
            label: "DC bypass",
            body: "Cargo is already destined for known stores or regional DCs — sending it through your own warehouse first just adds touches. Cross-dock at the port instead, and outbound straight to the final stop.",
          },
          {
            label: "Time-defined consolidations",
            body: "Multiple inbounds (LCL, less-than-truckload, parcel, container loads) need to be combined into one outbound load by a specific time. We hold the dock plan open until the last piece arrives, then sort and tender as a single move.",
          },
          {
            label: "Port-direct devan + cross-dock",
            body: "Container off the chassis, devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. Pairs naturally with the same-crew drayage and devan pattern.",
          },
        ]}
      />

      <CardGrid
        eyebrowText="Related floor work"
        title="How cross docking connects to the other services."
        items={[
          {
            label: "Devanning",
            body: (
              <>
                The hand-unload of an ocean container at the warehouse, with a
                piece-count audit against the bill of lading. After the count,
                freight can go to a rack, to an outbound carrier, or onto
                pallets. The path to the outbound carrier is this cross-dock.
                See{" "}
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>
                .
              </>
            ),
          },
          {
            label: "Transloading",
            body: (
              <>
                {TRANSLOAD_WHAT} The service page is the{" "}
                <Link href="/services/transloading" style={linkStyle}>
                  transloading warehouse near the Port of Charleston, SC
                </Link>
                . The walkthrough is the{" "}
                <Link href={transloadGuidePath} style={linkStyle}>
                  transloading Charleston
                </Link>{" "}
                guide.
              </>
            ),
          },
          {
            label: "Drayage",
            body: (
              <>
                The short haul from Wando Welch, North Charleston Terminal, and
                Hugh K. Leatherman into either building. The same crew that
                drove the container can hand it straight to the unload. That
                inbound leg is{" "}
                <Link href="/services/drayage" style={linkStyle}>
                  Port of Charleston drayage
                </Link>
                .
              </>
            ),
          },
          {
            label: "Deconsolidation",
            body: (
              <>
                The split. One master bill becomes several outbound shipments,
                each on its own house BOL, by customer, store, or region. A
                load can be deconsolidated and then cross-docked, or it can sit
                until each destination is ready. That page is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  Port of Charleston deconsolidation
                </Link>
                .
              </>
            ),
          },
          {
            label: "Bonded storage",
            body: (
              <>
                When the inbound is in bond and the outbound is also a bonded
                move — another bonded facility, or a re-export — the freight
                can cross the dock under bond without breaking the status. The
                buildings are a CBP Class 3{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded warehouse
                </Link>
                .
              </>
            ),
          },
          {
            label: "Pick and pack",
            body: (
              <>
                Pick and pack pulls each, inner, case, or pallet from the rack,
                packs it to the order spec, and tenders it parcel or LTL.
                Cross-dock freight is staged to move and is not put away into
                that rack. That work is{" "}
                <Link href="/services/pick-pack" style={linkStyle}>
                  pick and pack
                </Link>
                , not this page.
              </>
            ),
          },
          {
            label: "Amazon FBA prep",
            body: (
              <>
                Inspection, FNSKU labeling, polybagging, and forwarding to
                Amazon&apos;s network. It is booked as different work from pick
                and pack, and both can run in the same building. It is not this
                cross-dock. See{" "}
                <Link href="/services/fba-prep" style={linkStyle}>
                  Amazon FBA prep in Charleston, SC
                </Link>{" "}
                and the{" "}
                <Link href={fbaGuidePath} style={linkStyle}>
                  Port of Charleston to Amazon FBA
                </Link>{" "}
                guide.
              </>
            ),
          },
        ]}
      />

      <section
        id="transloading"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Transloading</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            Container transloading in Charleston.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            {TRANSLOAD_WHAT}
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            The service page for that handoff is the{" "}
            <Link href="/services/transloading" style={linkStyle}>
              transloading warehouse near the Port of Charleston, SC
            </Link>
            . A plain-language walkthrough — how it differs from cross-dock,
            devanning, and deconsolidation, and how the container moves from
            Wando Welch, North Charleston Terminal, and Hugh K. Leatherman —
            is the{" "}
            <Link href={transloadGuidePath} style={linkStyle}>
              transloading Charleston
            </Link>{" "}
            guide.
          </p>
        </div>
      </section>

      <section
        id="port-of-charleston"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Port of Charleston</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 760,
            }}
          >
            Distance to Port of Charleston terminals.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            This Charleston cross dock runs from both floors. The primary
            building is the <LadsonLink>{ladsonLocation.query}</LadsonLink>,{" "}
            {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}, {ladsonLocation.state}{" "}
            {ladsonLocation.postal}. The{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink>,{" "}
            {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}, {hanahanLocation.state}{" "}
            {hanahanLocation.postal}, is closer to the port terminals — the
            shortest drayage runs in our network. Inventory moves between both
            buildings as needed. Same WMS, same crew, same phone number.
            Inbound{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            is from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The miles below are the per-building figures already
            published on the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            and the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              Port of Charleston terminals
            </Link>{" "}
            guide.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            <OceanMiles
              heading="Hanahan — closer to the terminals"
              href={hanahanLocation.path}
              drives={hanahanLocation.drives}
            />
            <OceanMiles
              heading="Ladson — primary building"
              href={ladsonLocation.path}
              drives={ladsonLocation.drives}
            />
          </div>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 18,
              maxWidth: 760,
            }}
          >
            Both facilities sit within 25 miles of all three SC Ports Authority
            ocean terminals. Peak throughput across both locations is 30
            containers/day. Devanning, reworking, and cross-dock are scaled by
            product mix.
          </p>
        </div>
      </section>

      <CardGrid
        eyebrowText="Capacity & coverage"
        title="What you get when you cross-dock with us."
        items={[
          {
            label: "Throughput",
            body: "Peak throughput across both locations: 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix. Door count and dock space scale with the schedule — share the volume profile and we plan the dock plan to it.",
          },
          {
            label: "Sort criteria",
            body: "By SKU, by store, by route, by customer, by retailer DC. Mix as needed — the same load can split into store-level pallets for retail and route-level pallets for the rest.",
          },
          {
            label: "Labeling + BOLs",
            body: "UCC-128 / GS1-128 case labels, pallet placards, retailer-compliant pallet build, and BOLs in the format the carrier and the receiver expect. Routing guides honored.",
          },
          {
            label: "ASN out",
            body: "Outbound ASN (EDI 856) fired to the receiving DC at tender so the dock door knows what's on the way. EDI handled through your trading-partner setup or a third-party translator if you don't have one.",
          },
          {
            label: "Port-direct flow",
            body: (
              <>
                Cross-dock pairs with{" "}
                <Link href="/services/drayage" style={linkStyle}>
                  drayage
                </Link>{" "}
                and{" "}
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>{" "}
                — container off the chassis, hand-unloaded on the dock, sorted
                to outbound staging, gone same day when the windows align. When
                one inbound container has to become several house BOLs, that
                split is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  Port of Charleston deconsolidation
                </Link>
                .
              </>
            ),
          },
          {
            label: "Cargo insurance",
            body: "Warehouse legal liability and cargo coverage on freight while it's on the dock — limits at $2,000,000.",
          },
        ]}
      />

      <FaqList
        title="Questions about cross docking in Charleston, SC."
        items={FAQ}
      />

      <ServiceClose
        eyebrowText="Tight retailer window or a port-direct flow?"
        title="Send the routing guide, the inbound shape, and the outbound destinations — we'll quote the dock plan."
      />
    </>
  );
}

function OceanMiles({
  heading,
  href,
  drives,
}: {
  heading: string;
  href: string;
  drives: readonly PublishedDrive[];
}) {
  const ocean = oceanDrives(drives);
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
          fontWeight: 600,
          margin: 0,
        }}
      >
        <Link href={href} style={{ color: colors.ink, textDecoration: "underline" }}>
          {heading}
        </Link>
      </h3>
      <dl style={{ margin: "14px 0 0" }}>
        {ocean.map((drive) => (
          <div key={drive.label} style={{ marginTop: 10 }}>
            <dt
              style={{
                fontFamily: fonts.heading,
                fontSize: 15,
                fontWeight: 600,
                color: colors.ink,
              }}
            >
              {drive.name}
            </dt>
            <dd
              style={{
                margin: "4px 0 0",
                fontFamily: fonts.body,
                fontSize: 14.5,
                lineHeight: 1.5,
                color: colors.steel,
              }}
            >
              {drive.distance} — {drive.route}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
