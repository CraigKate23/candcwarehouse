import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { HanahanLink } from "../../components/HanahanLink";
import { LadsonLink } from "../../components/LadsonLink";
import { areaServed } from "../../components/structured-data";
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
  businessHours,
  colors,
  container,
  eyebrow,
  fbaGuidePath,
  fonts,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
} from "../../components/styles";

// Facts on this page are restated from pages already on the site:
// this page's prior copy, /services, /guides/port-of-charleston-to-amazon-fba,
// /services/drayage, /services/devanning, /services/bonded-storage,
// /services/pick-pack, /services/wms, /services/cross-dock,
// /services/deconsolidation, /facility, /faq, /3pl-charleston-sc,
// and the location constants. No rate, fee, turn time, capacity,
// certification, or customer is added. The $0.60 defect figure, the
// same-week line, and the no-setup-fee line are the ones already
// printed here.

const PATH = "/services/fba-prep";
// 49 characters. Leads with the query; brand is business.name.
// `absolute` keeps the layout template from appending the name again.
const TITLE = "Amazon FBA Prep in Charleston, SC | C&C Warehouse";
// 144 characters. Same lead phrase, then the prep-center query.
const DESCRIPTION =
  "Amazon FBA Prep in Charleston, SC at C&C Warehouse, an FBA prep center near the Port of Charleston. FNSKU labeling, polybagging, and forwarding.";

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
        alt: "C&C Warehouse — Amazon FBA prep and forwarding near the Port of Charleston",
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

const COVERS_ANSWER = `Amazon FBA prep at ${business.name} covers inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, and bundling. Amazon's prep rules are treated as production specs, not suggestions. Bags with a 5-inch or larger opening need a suffocation warning, barcodes must scan through the bag, and every unit needs its FNSKU. Inbound is a container from the port, LTL from a supplier, or parcel from anywhere. The warehouse receives against the packing list and photographs exceptions as it goes — the same discipline as the devan piece-count audit. The container path is devan and prep in one facility. Forwarding is carton or pallet, labeled and tendered on Amazon partnered-carrier rates, with a signed tally the same day it ships. You create the shipment plan; the warehouse confirms the numbers match before anything ships. Live counts and photos are in the customer portal.`;

const WHERE_ANSWER = `Amazon FBA prep in Charleston, SC runs at two buildings. The primary building is the ${ladsonLocation.query}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The secondary building is the ${hanahanLocation.query}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. Together the buildings are 90,000+ sq ft, with 3,000+ racked pallet positions across both buildings, plus floor-load capacity for oversized cargo. C&C is a CBP Class 3 bonded warehouse in both cities. Inventory moves between both buildings as needed. Same WMS, same crew, same phone number. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const DISTANCE_ANSWER = `Published drive distances from the ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state}: ${oceanSentence(hanahanLocation.drives)}. From the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const CLOSER_ANSWER = `Hanahan. That building is closer to the port terminals — the shortest drayage runs in our network. Hugh K. Leatherman is ${hanahanLeatherman.about} — the closest terminal to the Hanahan facility. North Charleston Terminal is ${hanahanNct.about}. Wando Welch is ${hanahanWando.about}. Ladson is the primary building, with published runs of ${ladsonWando.about} to Wando Welch, ${ladsonNct.about} to North Charleston Terminal, and ${ladsonLeatherman.about} to Hugh K. Leatherman.`;

const AMAZON_2026_ANSWER =
  "As of January 1, 2026, Amazon no longer labels, bags, or preps inventory at its US fulfillment centers. Everything you send must arrive prepped to spec — or it doesn't qualify for damage reimbursement. Amazon's own guidance to sellers is to prep it yourself or hire a third-party prep provider. That's us.";

const CONTAINER_ANSWER =
  "Yes. The container path is devan and prep in one facility, one invoice. Devanning is a hand-unload at the warehouse, with a piece-count audit and exception documentation against the bill of lading. The container is photographed, and the seal number is recorded against the BOL before the seal is broken. Each carton, drum, or piece is counted as it crosses the dock. Shortages, overages, mis-marks, and damaged pieces are flagged, photographed, and noted. A signed piece-count tally is sent the same day the container is unloaded. Sellable units are then prepped and forwarded from that facility. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg, and the same crew that drayed the container can hand it straight to the unload.";

const CONNECT_ANSWER =
  "Drayage is the inbound leg from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman into either building. The same crew that drayed the container can hand it straight to the unload. Devanning is the hand-unload of an ocean container at the warehouse, with a piece-count audit against the bill of lading. After that count, freight can go to a rack, to an outbound carrier, or onto pallets. Sellable units headed to Amazon are prepped and forwarded from that facility. The container path here is devan and prep in one facility. Bonded storage is the Class 3 hold: duty is owed when goods enter for consumption, not while they sit here, and imported inventory can be withdrawn in tranches as Amazon needs it, with duty deferred on the rest. Pick and pack is your orders to your customers or DCs. FBA prep is labeling, polybagging, and forwarding to Amazon's network to Amazon's spec. Both can run in the same building. They are booked as different work. Counts for either path are on the WMS, with live counts and photos in the customer portal. Cross-dock is freight in on one dock, sorted, and tendered back out without being put away into rack storage. Container deconsolidation breaks one inbound container or trailer into multiple outbound shipments — by customer, by store, or by region. Those are different jobs from this prep line. The longer walkthrough, from terminal pickup to Amazon FBA, is the Port of Charleston to Amazon FBA guide.";

const PICKPACK_ANSWER =
  "No. FBA prep is labeling, polybagging, and forwarding to Amazon's network to Amazon's spec. Pick and pack is your orders to your customers or DCs. Both can run in the same building. They are booked as different work.";

const CROSSDOCK_ANSWER =
  "No. Cross-dock is freight in on one dock, sorted on the floor, and tendered back out on another dock without being put away into rack storage. Amazon FBA prep is inspection, FNSKU labeling, polybagging, and forwarding to Amazon's network. Both can run in the same building. They are booked as different work.";

const DECON_ANSWER =
  "No. Container deconsolidation breaks one inbound container or trailer into multiple outbound shipments — by customer, by store, or by region — on the warehouse floor in Ladson and Hanahan. Amazon FBA prep is inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, and bundling, then carton or pallet forwarding on Amazon partnered-carrier rates.";

const POLY_ANSWER =
  "Bags with a 5-inch or larger opening need a suffocation warning, barcodes must scan through the bag, and every unit needs its FNSKU. We treat Amazon's prep rules as production specs — it's how our clients avoid inbound defect fees.";

const BOND_ANSWER =
  "Yes — that's our Class 3 designation. C&C is a CBP-designated Class 3 bonded warehouse, an importer's private bonded warehouse, in Ladson and Hanahan. Bonded storage is voluntary: the importer or their broker elects to place cargo on bond. Duty is owed when goods enter for consumption, not while they sit here. Cargo can remain up to five years from the date of importation under the standard CBP rule. Bonded inventory is tracked at the SKU / lot level, and CBP permits partial withdrawals against the original entry, so some of a container can go to FBA while the rest stays on bond. Hold imported inventory on bond and withdraw it in tranches as Amazon needs it, with duty deferred on the rest. Drayage can run as an in-bond move so that status carries from the terminal onto the bonded floor, and bonded containers can be devanned under bond into bonded inventory without breaking the bond.";

const PORTAL_ANSWER = `Live counts and photos are in the customer portal at ${business.portalHost}. Counts live in a warehouse management system, not a spreadsheet. On-hand, aging, in-and-out activity, and bond status are pulled on demand. Bonded, General Order, and free cargo show under one logon, for both ${ladsonLocation.city} and ${hanahanLocation.city}. Lot and serial numbers are tracked when the product has them. The phone number is still ${business.phoneDisplay} when the portal is not the right tool.`;

const SHIP_ANSWER =
  "You create the shipment plan. The warehouse confirms the numbers match before anything ships. Forwarding is carton or pallet, labeled and tendered on Amazon partnered-carrier rates, with a signed tally the same day it ships.";

const PRODUCTS_ANSWER =
  "General merchandise — including the oversize, heavy, and automotive product most prep centers refuse. Auto parts, hardware, and industrial goods are what we've racked for 25+ years. We don't handle hazardous materials, cold-chain, or live animals. If you're not sure whether your product fits, call and we'll tell you straight.";

const NEW_SELLER_ANSWER =
  "Yes. No setup fee and no monthly minimum to start. Per-unit pricing is tiered by monthly volume — tell us what you sell and how it arrives, and you'll have a quote the same day.";

const GUIDE_ANSWER =
  "This page is the Amazon FBA prep service in Charleston, SC: what the prep line covers, how it connects to the other warehouse services, and how to request a quote. The Port of Charleston to Amazon FBA guide is the longer walkthrough — terminal pickup, a piece-count devan, an optional bond hold, then the prep and forwarding already listed here. A rate is not printed on either page.";

const QUOTE_ANSWER = `${NEW_SELLER_ANSWER} Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "What does Amazon FBA prep in Charleston, SC include?",
    a: COVERS_ANSWER,
  },
  {
    q: "What did Amazon change in 2026?",
    a: AMAZON_2026_ANSWER,
  },
  {
    q: "Where do you do Amazon FBA prep in Charleston, SC?",
    a: WHERE_ANSWER,
  },
  {
    q: "How far is the FBA prep center from the Port of Charleston terminals?",
    a: DISTANCE_ANSWER,
  },
  {
    q: "Which building is closer to the Port of Charleston for FBA prep?",
    a: CLOSER_ANSWER,
  },
  {
    q: "Can you prep directly out of my import container?",
    a: CONTAINER_ANSWER,
  },
  {
    q: "How does Amazon FBA prep connect to drayage, devanning, and the other floor services?",
    a: CONNECT_ANSWER,
  },
  {
    q: "Is pick and pack the same as Amazon FBA prep?",
    a: PICKPACK_ANSWER,
  },
  {
    q: "Is cross-dock the same as Amazon FBA prep?",
    a: CROSSDOCK_ANSWER,
  },
  {
    q: "Is container deconsolidation the same as FBA prep?",
    a: DECON_ANSWER,
  },
  {
    q: "What does Amazon require for polybags and labels?",
    a: POLY_ANSWER,
  },
  {
    q: "Can inventory stay on bond before going to FBA?",
    a: BOND_ANSWER,
  },
  {
    q: "How do I see counts while freight is being prepped for Amazon?",
    a: PORTAL_ANSWER,
  },
  {
    q: "Who creates the Amazon shipment plan, and how does forwarding work?",
    a: SHIP_ANSWER,
  },
  {
    q: "What kinds of products do you prep?",
    a: PRODUCTS_ANSWER,
  },
  {
    q: "Do you work with new Amazon sellers?",
    a: NEW_SELLER_ANSWER,
  },
  {
    q: "How is this page different from the Port of Charleston to Amazon FBA guide?",
    a: GUIDE_ANSWER,
  },
  {
    q: "How do I request a quote for Amazon FBA prep?",
    a: QUOTE_ANSWER,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://www.candcwarehouse.com${PATH}#service`,
  serviceType: "Amazon FBA Prep",
  name: "Amazon FBA Prep in Charleston, SC",
  alternateName: [
    "FBA prep center near the Port of Charleston",
    "Amazon FBA prep near the Port of Charleston",
  ],
  description: DESCRIPTION,
  url: `https://www.candcwarehouse.com${PATH}`,
  provider: { "@id": "https://www.candcwarehouse.com/#localbusiness" },
  areaServed,
  audience: {
    "@type": "BusinessAudience",
    name: "Amazon FBA sellers, wholesale and private-label brands importing through the Port of Charleston",
  },
};

const h2Style = {
  fontFamily: fonts.heading,
  fontSize: "clamp(26px, 3vw, 34px)",
  fontWeight: 700,
  marginTop: 10,
  maxWidth: 760,
} as const;

const ledeStyle = {
  fontFamily: fonts.body,
  fontSize: 16.5,
  lineHeight: 1.65,
  color: colors.steel,
  marginTop: 14,
  maxWidth: 760,
} as const;

export default function FbaPrepPage() {
  return (
    <>
      <JsonLd id="service-jsonld" data={serviceJsonLd} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd("Amazon FBA prep", PATH)}
      />

      <ServiceHero
        crumb="FBA prep"
        eyebrowText="Amazon FBA prep · Port of Charleston"
        title="Amazon FBA Prep in Charleston, SC"
        slogan="Amazon stopped prepping your inventory. We didn't."
        lede={
          <>
            <p style={{ margin: 0 }}>
              As of January 1, 2026, Amazon no longer labels, bags, or preps
              inventory at its fulfillment centers — everything you send must
              arrive prepped. We inspect, label, bag, bundle, and forward your
              product to Amazon&apos;s network, from the same dock where your
              container lands. {business.name} is an FBA prep center near the
              Port of Charleston. Minutes from the Port of Charleston, at the{" "}
              <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
              <HanahanLink>{hanahanLocation.query}</HanahanLink>. C&amp;C is a
              CBP Class 3 bonded warehouse in both cities. That operation is
              the{" "}
              <Link href={threePlPath} style={linkStyle}>
                3PL warehouse in Charleston, SC
              </Link>
              .
            </p>
            <p style={{ margin: "16px 0 0" }}>
              The longer walkthrough — from terminal pickup to Amazon FBA —
              is the{" "}
              <Link href={fbaGuidePath} style={linkStyle}>
                Port of Charleston to Amazon FBA
              </Link>{" "}
              guide. This page is the prep service: the work on the line, the
              buildings it runs in, and how it sits next to the other services.
            </p>
          </>
        }
      />

      <FactStrip
        items={[
          { label: "Prep", value: "Inspect, FNSKU, polybag" },
          { label: "Inbound", value: "Container, LTL, or parcel" },
          { label: "Oversize", value: "Accepted — our specialty" },
          { label: "Bonded capable", value: "Class 3 — store on bond" },
        ]}
      />

      <section
        id="what-fba-prep-covers"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>The prep line</div>
          <h2 style={h2Style}>What Amazon FBA prep at C&amp;C covers.</h2>
          <p style={ledeStyle}>{COVERS_ANSWER}</p>
          <p style={ledeStyle}>
            Oversize, heavy, and automotive product is accepted. Hazardous
            materials, cold-chain, and live animals are not. That line is Port
            of Charleston FBA prep when the container lands at Wando Welch,
            North Charleston Terminal, or Hugh K. Leatherman and the units are
            headed to Amazon. The{" "}
            <Link href={fbaGuidePath} style={linkStyle}>
              Port of Charleston to Amazon FBA
            </Link>{" "}
            guide walks the terminal pickup, the piece-count devan, and the
            optional bond hold. The cards below are the prep itself.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            <DetailCard
              label="Inspection"
              body="The receipt is against your packing list. Exceptions are photographed as the crew goes. On a container, the discipline is the same as the devan piece-count audit, and sellable units are what move to the prep line."
            />
            <DetailCard
              label="FNSKU labeling"
              body="Every unit needs its FNSKU. Amazon's prep rules are treated as production specs, not suggestions."
            />
            <DetailCard
              label="Polybagging"
              body="Polybagging includes suffocation warnings. Bags with a 5-inch or larger opening need a suffocation warning, and barcodes must scan through the bag."
            />
            <DetailCard
              label="Bubble wrap and bundling"
              body="Bubble wrap and bundling sit on the same prep line as the label and the bag."
            />
            <DetailCard
              label="Forwarding"
              body="Carton or pallet, labeled and tendered on Amazon partnered-carrier rates. A signed tally goes out the same day it ships."
            />
            <DetailCard
              label="Portal visibility"
              body={`Live counts and photos are in the customer portal at ${business.portalHost}. You create the shipment plan; the warehouse confirms the numbers match before anything ships.`}
            />
          </div>
        </div>
      </section>

      <StepGrid
        eyebrowText="How it works"
        title="From your supplier to Amazon's network in four steps."
        lede="Most prep centers are a middle stop. We're the first stop after the terminal — drayage, devan, prep, and forwarding from one crew, so nothing gets re-handled and nothing gets lost between vendors."
        steps={[
          {
            n: "01",
            title: "Send it here",
            body: "Container from the port, LTL from your supplier, or parcel from anywhere. We receive against your packing list and photograph exceptions as we go — same discipline as our devan piece-count audits.",
          },
          {
            n: "02",
            title: "We prep to Amazon's spec",
            body: "Inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, bundling — Amazon's prep rules treated as production specs, not suggestions.",
          },
          {
            n: "03",
            title: "You see everything",
            body: "Live counts and photos in the customer portal. You create the shipment plan; we confirm the numbers match before anything ships.",
          },
          {
            n: "04",
            title: "We forward to the FC",
            body: "Carton or pallet, labeled and tendered on Amazon partnered-carrier rates. Signed tally, same day.",
          },
        ]}
      />

      <CardGrid
        tone="deep"
        eyebrowText="When C&C is the right prep center"
        title="Four situations where prepping in Charleston wins."
        items={[
          {
            label: "You import through Charleston",
            body: "Every other prep option means a freight leg from the port to somewhere else. We're minutes from the terminals — your product is prepped the same week it clears.",
          },
          {
            label: "Amazon was doing your prep",
            body: "Amazon ended its own FBA prep and labeling service on January 1, 2026. Unprepped shipments no longer qualify for damage reimbursement, and inbound defect fees run about $0.60 per unit. You need a replacement that treats compliance as non-negotiable.",
          },
          {
            label: "Heavy, oversized, or automotive",
            body: "Most prep centers cap out at shoebox-sized. Oversize, heavy, and awkward is our normal — auto parts, hardware, and industrial goods are what we've racked for 25+ years.",
          },
          {
            label: "You want inventory on bond",
            body: "Feed FBA in tranches and defer duty on the rest. This is the one thing a CBP Class 3 bonded warehouse can do that no ordinary prep center can.",
          },
        ]}
      />

      <CardGrid
        eyebrowText="Related floor work"
        title="How Amazon FBA prep connects to our other services."
        items={[
          {
            label: "Drayage",
            body: (
              <>
                Drayage is the short-haul container move from Wando Welch,
                North Charleston Terminal, and Hugh K. Leatherman into either
                building. The same crew that drayed the container can hand it
                straight to the unload. That inbound leg is{" "}
                <Link href="/services/drayage" style={linkStyle}>
                  drayage
                </Link>
                .
              </>
            ),
          },
          {
            label: "Devanning",
            body: (
              <>
                The hand-unload at the warehouse, with a piece-count audit
                against the bill of lading. The seal number is recorded before
                the seal is broken, exceptions are photographed, and the signed
                tally goes out the same day the container is unloaded. The
                container path is devan and prep in one facility. See{" "}
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>
                .
              </>
            ),
          },
          {
            label: "Bonded storage",
            body: (
              <>
                Class 3 is the importer&apos;s private bonded warehouse.
                Duty is owed when goods enter for consumption, not while they
                sit here. Hold imported inventory on bond and withdraw it in
                tranches as Amazon needs it, with duty deferred on the rest.
                Cargo can remain up to five years from the date of importation
                under the standard CBP rule. Bonded inventory is tracked at the SKU /
                lot level, and CBP permits partial withdrawals against the
                original entry. See{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded storage
                </Link>
                .
              </>
            ),
          },
          {
            label: "Pick and pack",
            body: (
              <>
                FBA prep is labeling, polybagging, and forwarding to
                Amazon&apos;s network to Amazon&apos;s spec. Pick and pack is
                your orders to your customers or DCs. Both can run in the same
                building. They are booked as different work. That order work
                is{" "}
                <Link href="/services/pick-pack" style={linkStyle}>
                  pick and pack fulfillment in Charleston, SC
                </Link>
                .
              </>
            ),
          },
          {
            label: "WMS",
            body: (
              <>
                Receive, putaway, pick, and ship are tracked in a warehouse
                management system. Bonded, General Order, and free cargo show
                under one logon at {business.portalHost}, for both buildings.
                Live counts and photos for this prep line are in that same
                customer portal. The record is{" "}
                <Link href="/services/wms" style={linkStyle}>
                  WMS-tracked inventory
                </Link>
                .
              </>
            ),
          },
          {
            label: "Cross-dock",
            body: (
              <>
                Freight in on one dock, sorted on the floor, and tendered back
                out without being put away into rack storage. That speed
                pattern is{" "}
                <Link href="/services/cross-dock" style={linkStyle}>
                  cross docking in Charleston, SC
                </Link>
                . The port-direct version of that handoff is the{" "}
                <Link href="/services/transloading" style={linkStyle}>
                  transloading warehouse near the Port of Charleston
                </Link>
                . It is booked as different work from this prep line, and both
                can run in the same building.
              </>
            ),
          },
          {
            label: "Deconsolidation",
            body: (
              <>
                Container deconsolidation breaks one inbound container or
                trailer into multiple outbound shipments — by customer, by
                store, or by region — on the warehouse floor in Ladson and
                Hanahan. That split is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  container deconsolidation
                </Link>
                . Amazon FBA prep on this page is inspection, FNSKU labeling,
                polybagging, bundling, and forwarding.
              </>
            ),
          },
          {
            label: "The port-to-FBA guide",
            body: (
              <>
                This page is the prep service. The guide is the longer
                walkthrough — terminal pickup, a piece-count devan, an
                optional bond hold, then the prep and forwarding listed here.
                A rate is not printed on either page. Read{" "}
                <Link href={fbaGuidePath} style={linkStyle}>
                  Port of Charleston to Amazon FBA
                </Link>
                .
              </>
            ),
          },
        ]}
      />

      <section
        id="port-of-charleston"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Ladson and Hanahan</div>
          <h2 style={h2Style}>Distance to Port of Charleston terminals.</h2>
          <p style={ledeStyle}>
            This FBA prep center runs from both floors. The primary building
            is the <LadsonLink>{ladsonLocation.query}</LadsonLink>,{" "}
            {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}, {ladsonLocation.state}{" "}
            {ladsonLocation.postal}. The{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink>,{" "}
            {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}, {hanahanLocation.state}{" "}
            {hanahanLocation.postal}, is closer to the port terminals — the
            shortest drayage runs in our network. Together the buildings are
            90,000+ sq ft, with 3,000+ racked pallet positions across both
            buildings, plus floor-load capacity for oversized cargo. Inventory
            moves between both buildings as needed. Same WMS, same crew, same
            phone number. C&amp;C is a CBP Class 3 bonded warehouse in both
            cities. Inbound{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            is from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The miles below are the per-building figures already
            published on the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>
            , the location pages, and the{" "}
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
          <p style={ledeStyle}>
            Both facilities sit within 25 miles of all three SC Ports
            Authority ocean terminals. Hanahan is closer to the port terminals
            — the shortest drayage runs in our network.
          </p>
        </div>
      </section>

      <CardGrid
        eyebrowText="Capacity & coverage"
        title="What you get when you prep with us."
        items={[
          {
            label: "Container to FC, one facility",
            body: (
              <>
                Your import lands at Wando Welch, NCT, or Leatherman. We dray
                it, hand-unload it with a piece-count audit (
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>
                ), prep it, and forward it — no second warehouse, no freight
                leg between your devan provider and your prep center. The
                container path is devan and prep in one facility. Published
                miles from each building are in the{" "}
                <Link href={fbaGuidePath} style={linkStyle}>
                  Port of Charleston to Amazon FBA
                </Link>{" "}
                guide.
              </>
            ),
          },
          {
            label: "The freight others won't take",
            body: "Oversize, heavy, and awkward is our normal. Auto parts, hardware, industrial goods — the product garage prep centers refuse is the product we've racked for 25+ years.",
          },
          {
            label: "Bonded storage behind the prep line",
            body: (
              <>
                CBP Class 3 designation means imported inventory can sit on
                bond — duty deferred — until you&apos;re ready to feed it into
                FBA. Almost no prep center in the country can offer this. See{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded storage
                </Link>
                .
              </>
            ),
          },
          {
            label: "Documentation",
            body: "Receiving against your packing list with photographed exceptions, live counts in the customer portal, and shipment-level confirmation before anything tenders to Amazon.",
          },
          {
            label: "Forwarding",
            body: "Carton or pallet forwarding, labeled and tendered on Amazon partnered-carrier rates. Signed tally the same day it ships.",
          },
          {
            label: "Cargo insurance",
            body: "Warehouse legal liability and cargo coverage on stored inventory — limits at $2,000,000.",
          },
          {
            label: "How a quote starts",
            body: (
              <>
                {NEW_SELLER_ANSWER} Call {business.phoneDisplay}, email{" "}
                {business.email}, or use the{" "}
                <Link href="/quote" style={linkStyle}>
                  quote form
                </Link>
                . Hours published on the site are {businessHours.display}.
              </>
            ),
          },
        ]}
      />

      <FaqList
        title="Questions about Amazon FBA prep in Charleston, SC."
        items={FAQ}
      />

      <ServiceClose
        eyebrowText="Selling on Amazon?"
        title="Your container is already coming to Charleston. Your prep center should be here too."
      />
    </>
  );
}

function DetailCard({ label, body }: { label: string; body: ReactNode }) {
  return (
    <div
      style={{
        background: colors.paper,
        border: `1px solid ${colors.line}`,
        borderRadius: 12,
        padding: 20,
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
          fontFamily: fonts.body,
          fontSize: 15,
          lineHeight: 1.6,
          color: colors.ink,
          marginTop: 8,
        }}
      >
        {body}
      </div>
    </div>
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
