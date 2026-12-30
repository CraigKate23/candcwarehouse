import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { HanahanLink } from "../../components/HanahanLink";
import { LadsonLink } from "../../components/LadsonLink";
import { areaServed } from "../../components/structured-data";
import {
  business,
  businessHours,
  colors,
  container,
  eyebrow,
  fonts,
  fbaGuidePath,
  goGuidePath,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
  transloadGuidePath,
  transloadServicePath,
  crossDockGuidePath,
} from "../../components/styles";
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

// Facts on this page are restated from pages already on the site:
// /services/cross-dock, /guides/transloading-port-of-charleston,
// /services/devanning, /services/drayage, /services/deconsolidation,
// /services/bonded-storage, /services/general-order,
// /services/overweight-reworking, /services/fba-prep, /facility, /faq,
// and the location pages. No rate, fee, turn time, capacity,
// certification, or customer is added.

const PATH = transloadServicePath;
// 51 characters. The phrase leads, then the "| C&C" suffix used on the
// other service pages. `absolute` keeps the layout template from
// appending the full business name.
const TITLE = "Transloading Warehouse, Port of Charleston SC | C&C";
// 142 characters. Ladson and Hanahan are the two buildings already
// named on the location pages.
const DESCRIPTION =
  "Transloading warehouse, Port of Charleston SC. Ladson and Hanahan floors. Off the chassis, devanned on the dock, straight to outbound staging.";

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
        alt: "C&C Warehouse — transloading warehouse, Port of Charleston SC, in Ladson and Hanahan",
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

const WHAT_ANSWER =
  "A transloading warehouse near the Port of Charleston, SC is the port-direct devan and cross-dock. The ocean container comes off the chassis at the warehouse dock, the freight is unloaded there, and it goes straight to outbound staging. There is no put-away, no rack pull, and no second touch. It pairs with drayage and the devan done by the same crew. The cargo touches the floor, and it does not dwell.";

const WHERE_ANSWER = `Transloading runs at both buildings. The primary floor is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}, sits closer to the port terminals and has the shortest drayage runs in the network. Freight can move between the buildings. The WMS, the crew, and the phone number stay the same.`;

const PORT_ANSWER = `The inbound leg is drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman into either building. From ${hanahanLocation.city}: ${oceanSentence(hanahanLocation.drives)}. From ${ladsonLocation.city}: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const DISTANCE_ANSWER = `Published drive distances from the ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state}: ${oceanSentence(hanahanLocation.drives)}. From the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const CLOSER_ANSWER = `The ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}, is closer to the port terminals and has the shortest drayage runs in the network. The primary floor is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. Freight can move between the buildings. The WMS, the crew, and the phone number stay the same.`;

const COMPARE_ANSWER =
  "Cross-dock is the speed pattern: freight comes in one side and goes out the other, often the same day, with little or no dwell. Transloading is that pattern when the inbound is an ocean container taken off the chassis at the dock. Devanning is the hand unload itself, with a piece-count audit against the bill of lading. After a devan, freight can go to a rack, to an outbound carrier, or onto pallets. Straight to outbound staging, with no put-away, is the transload. Deconsolidation is the split: one master bill becomes several outbound shipments, each on its own house BOL. A load can be split and then cross-docked, or it can wait until each destination is ready.";

const CREW_ANSWER =
  "Drayage is the short haul from a SC Ports Authority terminal to the warehouse. Once the container is available, the appointment is booked and the chassis is lined up — standard, tri-axle, or heavy-haul — so the box is not left accruing per diem or demurrage. The driver takes possession and confirms the seal is intact before the gate. A seal anomaly is photographed and reported before the drive. At the dock, that same crew can hand the container straight to the unload. There is no intermediate yard in that pattern.";

const BOND_ANSWER = `Yes, when the inbound is in bond and the outbound is also a bonded move, such as a move to another bonded facility or a re-export. That freight can cross the dock under bond without breaking the status. A Class 3 warehouse can also take an in-bond container off the terminal onto the bonded floor without breaking the bond. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}.`;

const TURN_ANSWER =
  "Same-day when the inbound and outbound windows align. If the outbound carrier does not pull until the following day, the freight is staged on the floor, not in the rack, and tendered at the booked appointment. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix.";

const QUOTE_ANSWER = `This page does not publish a rate. A quote starts from the routing guide, the inbound shape, and the outbound destinations. If a retailer has a compliance manual, share it before the first load. The drayage page asks for the booking, the vessel ETA, and the destination. The devanning page asks for the bill of lading and the ETA. If one container has to leave as separate shipments, the deconsolidation page asks for a master bill of lading, a manifest that shows which cartons or pallets belong to which destination, and any routing rules — by store, by DC, or by customer. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}`;

const EMPTY_ANSWER =
  "After the container is unloaded — whether that is a same-day devan, a bonded receipt, or freight staged for a later pull — the empty is returned and the chassis is split back to the originating terminal.";

const RACK_ANSWER =
  "Transload freight is staged to move. If the outbound carrier does not pull until the following day, the freight is staged on the floor, not in the rack, and tendered at the booked appointment. Combined racked pallet positions across both facilities are 3,000+, plus floor-load capacity for oversized cargo. That rack is for freight that is put away. Transloading does not use it.";

const PIECE_ANSWER =
  "Devanning, sometimes called stripping or destuffing, is the hand-unload of an ocean container at the warehouse rather than at the port terminal, with a piece-count audit against the bill of lading. The seal number is recorded against the bill of lading before the seal is broken. When the freight moves straight to outbound staging, with no put-away, that handoff is the transload.";

const WHEN_ANSWER =
  "Transload when the outbound destinations are already known and the freight should not be put away. The ocean container comes off the chassis, is hand-unloaded on the dock with a piece-count against the bill of lading, and the freight moves straight to outbound staging. There is no put-away, no rack pull, and no second touch. Devan-and-store is the other path after that same piece-count: cargo can be staged to a rack. Combined racked pallet positions across both facilities are 3,000+, plus floor-load capacity for oversized cargo. That rack is for freight that is put away. Bonded storage is a voluntary hold on that floor: the importer or broker elects to place cargo on bond, and duty is not owed until the goods are entered for consumption. Cross-dock is the speed pattern for freight that comes in one side and goes out the other, often the same day, with little or no dwell. Transloading is that pattern when the inbound is an ocean container taken off the chassis at the dock. If the outbound carrier does not pull until the following day, transload freight is staged on the floor, not in the rack, and tendered at the booked appointment.";

const SEND_ANSWER = `This page does not publish a rate. Send the routing guide, the inbound shape, and the outbound destinations. The dock plan is quoted from those. If a retailer has a compliance manual, share it before the first load. For the inbound move, the drayage page asks for the booking, the vessel ETA, and the destination. The devanning page asks for the bill of lading and the ETA. If one container has to leave as separate shipments, send a master bill of lading, a manifest that shows which cartons or pallets belong to which destination, and any routing rules — by store, by DC, or by customer. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}`;

const PAIR_ANSWER =
  "Drayage is the inbound leg from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. The same crew that drayed the container can hand it straight to the unload. An in-bond inbound headed to another bonded facility, or for re-export, can cross the dock without breaking the bond. A Class 3 warehouse can take an in-bond container off the terminal onto the bonded floor without breaking the bond. General Order is the involuntary hold when freight goes unclaimed past the 15-day window. After CBP authorizes release, the freight can go to the importer, to a truck, or into another service on the floor such as devanning or cross-dock. Transloading is the port-direct version of that cross-dock. An overweight ocean container is too heavy to move legally on US highways as one load, so it is hand-unloaded, re-palletized, and redistributed across outbound loads that each comply with the federal limits of 80,000 lb gross and 34,000 lb tandem, weighed on a certified scale. Deconsolidation is the split: one master bill becomes several outbound shipments, each on its own house BOL. A load can be split and then cross-docked. Amazon FBA prep is inspection, FNSKU labeling, polybagging, and forwarding to Amazon's network. That work is booked as different work from a transload. The container path for FBA is devan and prep in one facility. Both can run in the same building.";

const GO_ANSWER =
  "General Order is not a transload. It is the involuntary hold when freight goes unclaimed past the 15-day window at the port. C&C is a CBP-designated General Order facility in Ladson and Hanahan. After the entry is filed and duties and warehouse charges are settled, CBP authorizes release. The freight can then go to the importer, to a truck, or into another service on the floor such as devanning or cross-dock. When the next move is a container taken off the chassis, piece-counted, and sent straight to outbound staging, that handoff is the transload.";

const FAQ: { q: string; a: string }[] = [
  {
    q: "How far is the transloading warehouse from the Port of Charleston terminals?",
    a: DISTANCE_ANSWER,
  },
  {
    q: "Which warehouse is closer to the Port of Charleston for a transload?",
    a: CLOSER_ANSWER,
  },
  {
    q: "What is a transloading warehouse near the Port of Charleston, SC?",
    a: WHAT_ANSWER,
  },
  {
    q: "Where is the transloading warehouse near the Port of Charleston, SC?",
    a: WHERE_ANSWER,
  },
  {
    q: "Which Port of Charleston terminals feed a transload?",
    a: PORT_ANSWER,
  },
  {
    q: "How does transloading pair with drayage?",
    a: CREW_ANSWER,
  },
  {
    q: "What happens to the empty container after a transload?",
    a: EMPTY_ANSWER,
  },
  {
    q: "Is a transload unload piece-counted against the bill of lading?",
    a: PIECE_ANSWER,
  },
  {
    q: "Does transload freight go into rack storage?",
    a: RACK_ANSWER,
  },
  {
    q: "How is transloading different from cross-dock, devanning, and deconsolidation?",
    a: COMPARE_ANSWER,
  },
  {
    q: "Can transload freight stay in bond?",
    a: BOND_ANSWER,
  },
  {
    q: "How fast can a transload turn?",
    a: TURN_ANSWER,
  },
  {
    q: "Do you publish a transload rate?",
    a: QUOTE_ANSWER,
  },
  {
    q: "When should I transload instead of devanning and storing?",
    a: WHEN_ANSWER,
  },
  {
    q: "What should I send for a transload quote at the Port of Charleston?",
    a: SEND_ANSWER,
  },
  {
    q: "How does a transload pair with bonded storage, General Order, overweight reworking, deconsolidation, and FBA prep?",
    a: PAIR_ANSWER,
  },
  {
    q: "Can freight released from General Order be transloaded?",
    a: GO_ANSWER,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://www.candcwarehouse.com${PATH}#service`,
  serviceType: "Container Transloading",
  name: "Transloading Warehouse, Port of Charleston SC",
  alternateName: [
    "Charleston transload",
    "Container transloading in Charleston",
    "Transloading warehouse, Port of Charleston SC",
    "Transloading warehouse near the Port of Charleston, SC",
  ],
  description: DESCRIPTION,
  url: `https://www.candcwarehouse.com${PATH}`,
  provider: { "@id": "https://www.candcwarehouse.com/#localbusiness" },
  areaServed,
  audience: {
    "@type": "BusinessAudience",
    name: "Importers, freight forwarders, and customs brokers using the Port of Charleston",
  },
};

export default function TransloadingPage() {
  return (
    <>
      <JsonLd id="service-jsonld" data={serviceJsonLd} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd("Transloading", PATH)}
      />

      <ServiceHero
        crumb="Transloading"
        eyebrowText="Ladson and Hanahan, SC"
        title="Transloading Warehouse, Port of Charleston SC"
        slogan="Off the chassis, devanned on the dock, straight to outbound staging."
        lede={
          <>
            The transloading warehouse, Port of Charleston SC, is
            the{" "}
            <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink>. Container
            transloading is the port-direct devan and cross-dock. The
            container comes off the chassis, is unloaded on the dock, and
            the freight moves to outbound staging — no put-away, no rack
            pull, no second touch. It pairs with{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            and{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>{" "}
            done by the same crew. Freight that comes in one side and goes
            out the other is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            . The importer walkthrough of that floor work is the{" "}
            <Link href={crossDockGuidePath} style={linkStyle}>
              Port of Charleston cross docking
            </Link>{" "}
            guide. {business.name} has been family-run since {business.foundedYear}.
            The same buildings are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehouse in Charleston, SC
            </Link>
            .
          </>
        }
      />

      <FactStrip
        items={[
          { label: "Handoff", value: "Chassis to outbound staging" },
          { label: "Turn", value: "Same-day when windows align" },
          { label: "Buildings", value: "Ladson and Hanahan" },
          { label: "Bond", value: "Holds when both legs are bonded" },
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
            Miles from Ladson and Hanahan to the Port of Charleston.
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
            The primary building is the{" "}
            <LadsonLink>Ladson, SC warehouse</LadsonLink>,{" "}
            {ladsonLocation.sqft} sq ft at {ladsonLocation.street},{" "}
            {ladsonLocation.city}, {ladsonLocation.state}{" "}
            {ladsonLocation.postal}. The{" "}
            <HanahanLink>Hanahan, SC warehouse</HanahanLink>,{" "}
            {hanahanLocation.sqft} sq ft at {hanahanLocation.street},{" "}
            {hanahanLocation.city}, {hanahanLocation.state}{" "}
            {hanahanLocation.postal}, is closer to the port terminals — the
            shortest drayage runs in the network. Inventory moves between the
            buildings as needed. Inbound{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            is from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The miles below are the published distances from
            each warehouse to those terminals, already on the location pages,
            the{" "}
            <Link href="/facility" style={linkStyle}>
              facility
            </Link>{" "}
            page, and the{" "}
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
            Both facilities sit within 25 miles of all three SC Ports
            Authority ocean terminals. A longer walkthrough of the handoff
            is{" "}
            <Link href={transloadGuidePath} style={linkStyle}>
              how transloading works at the Port of Charleston
            </Link>
            .
          </p>
        </div>
      </section>

      <StepGrid
        eyebrowText="How a transload moves"
        title="From the terminal stack to outbound staging."
        lede="The container is drayed in, unloaded on the dock, and staged to leave. It is not put away in between."
        steps={[
          {
            n: "01",
            title: "Book the terminal pull",
            body: "Once the container is available at Wando Welch, North Charleston Terminal, or Hugh K. Leatherman, the appointment is booked and a chassis is lined up — standard, tri-axle, or heavy-haul — so the box is not left accruing per diem or demurrage.",
          },
          {
            n: "02",
            title: "Confirm the seal at the gate",
            body: "The driver takes possession off the stack and checks that the seal is intact before leaving the terminal. A seal anomaly is photographed and reported before the drive, not after it.",
          },
          {
            n: "03",
            title: "Devann on the dock",
            body: "The container comes off the chassis at a dock door in Ladson or Hanahan and is hand-unloaded. The count is checked against the bill of lading. The same crew that drayed the box can hand it straight to that unload.",
          },
          {
            n: "04",
            title: "Stage outbound, then return the empty",
            body: "Freight moves straight to outbound staging. Same-day when the inbound and outbound windows align. If the carrier pulls the next day, the freight stays on the floor, not in the rack, until the booked appointment. The empty goes back, and the chassis is split to the terminal that released the box.",
          },
        ]}
      />

      <CardGrid
        tone="deep"
        eyebrowText="How the words differ"
        title="Transload, cross-dock, devan, and a split."
        items={[
          {
            label: "Cross-dock",
            body: (
              <>
                Freight in one side and out the other, often the same day,
                with little or no dwell. That work is{" "}
                <Link href="/services/cross-dock" style={linkStyle}>
                  cross docking in Charleston, SC
                </Link>
                . Transloading is the same handoff when the inbound is a
                container taken off the chassis.
              </>
            ),
          },
          {
            label: "Devanning",
            body: (
              <>
                The hand unload at the warehouse, with a piece-count against
                the bill of lading. After the count, freight can go to a
                rack, to an outbound carrier, or onto pallets. Straight to
                outbound staging is the transload. See{" "}
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>
                .
              </>
            ),
          },
          {
            label: "Deconsolidation",
            body: (
              <>
                The split. One master bill becomes several outbound
                shipments, each with its own house BOL, by customer, store,
                or region. A load can be split and then cross-docked. That
                page is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  Port of Charleston deconsolidation
                </Link>
                .
              </>
            ),
          },
          {
            label: "Storage",
            body: "Freight for a transload is staged to move. If the outbound carrier does not pull until the following day, it waits on the floor, not in the rack. The rack is for freight that is put away.",
          },
        ]}
      />

      <CardGrid
        eyebrowText="What the move includes"
        title="A port-direct handoff, from either building."
        items={[
          {
            label: "Both buildings",
            body: `Ladson at ${ladsonLocation.street} is the primary floor. Hanahan at ${hanahanLocation.street} is closer to the terminals. Same WMS, same crew, same phone number.`,
          },
          {
            label: "Same-crew drayage",
            body: "The short haul from Wando Welch, North Charleston Terminal, or Hugh K. Leatherman can end at the same dock that unloads the box. No intermediate yard on that pattern.",
          },
          {
            label: "Same-day when it lines up",
            body: (
              <>
                When the inbound and outbound windows align, the freight is
                in and out the same day. Peak throughput across both
                locations is 30 containers/day. Devanning,{" "}
                <Link href="/services/overweight-reworking" style={linkStyle}>
                  reworking
                </Link>
                , and cross-dock are scaled by product mix.
              </>
            ),
          },
          {
            label: "In bond when both legs are",
            body: (
              <>
                An in-bond inbound headed to another bonded facility, or for
                re-export, can cross the dock without breaking the bond. The
                buildings are a CBP Class 3{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded warehouse
                </Link>{" "}
                — an importer&apos;s private bonded warehouse — and a
                CBP-designated{" "}
                <Link href="/services/general-order" style={linkStyle}>
                  General Order
                </Link>{" "}
                facility.
              </>
            ),
          },
          {
            label: "Sort on the way across",
            body: "On a cross-dock, freight can be sorted by SKU, store, route, customer, or retailer DC, with labels, BOLs, and an outbound ASN in the form the receiver expects. A transload uses that same dock sequence with the container as the inbound.",
          },
          {
            label: "Quote from the documents",
            body: `No rate is published here. The dock plan is quoted from the routing guide, the inbound shape, and the outbound destinations. Call ${business.phoneDisplay} or use the quote form.`,
          },
        ]}
      />

      <section
        id="when-to-transload"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Which path fits the load</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 760,
            }}
          >
            Transload, devan-and-store, or cross-dock.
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
            The same dock in Ladson or Hanahan can run three different
            dispositions after a container lands. The choice is about
            whether the outbound is already known, and whether the freight
            should sit. The transloading warehouse, Port of Charleston SC,
            is the path when the inbound is an ocean container and the
            freight is staged to leave. A longer walkthrough of that
            handoff is{" "}
            <Link href={transloadGuidePath} style={linkStyle}>
              how transloading works at the Port of Charleston
            </Link>
            .
          </p>
          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 18,
            }}
          >
            <ChoiceCard
              title="Transload"
              body={
                <>
                  Use this when the destinations are already named and the
                  freight should not be put away. The container comes off
                  the chassis and is unloaded with{" "}
                  <Link href="/services/devanning" style={linkStyle}>
                    container devanning in Charleston
                  </Link>
                  . The freight then moves straight to outbound staging.
                  There is no rack pull and no second touch. Same-day when
                  the inbound and outbound windows align. If the outbound
                  carrier does not pull until the following day, the
                  freight waits on the floor, not in the rack, until the
                  booked appointment.
                </>
              }
            />
            <ChoiceCard
              title="Devan and store"
              body={
                <>
                  Use this when the count matters and the freight is not
                  ready to leave. After the piece-count against the bill
                  of lading, cargo can be staged to a rack, sent to an
                  outbound carrier, or palletized per the SOP. Combined
                  racked pallet positions across both facilities are
                  3,000+, plus floor-load capacity for oversized cargo.
                  That rack is for freight that is put away.{" "}
                  <Link href="/services/bonded-storage" style={linkStyle}>
                    Bonded storage
                  </Link>{" "}
                  is a voluntary hold on that floor: the importer or
                  broker elects it, and duty is not owed until the goods
                  are entered for consumption. Receive, putaway, pick,
                  and ship are tracked in the{" "}
                  <Link href="/services/wms" style={linkStyle}>
                    warehouse management system
                  </Link>
                  .
                </>
              }
            />
            <ChoiceCard
              title="Cross-dock"
              body={
                <>
                  Use this when transit time matters more than storage
                  cost, including when the inbound is not a container.
                  Freight comes in one side and goes out the other, often
                  the same day, with little or no dwell. The{" "}
                  <Link href="/services/cross-dock" style={linkStyle}>
                    cross docking in Charleston, SC
                  </Link>{" "}
                  page names retailer compliance windows, DC bypass, and
                  time-defined consolidations. Those consolidations can
                  combine LCL, less-than-truckload, parcel, and container
                  loads. Transloading is that same handoff when the
                  inbound is a container taken off the chassis. The
                  importer walkthrough is the{" "}
                  <Link href={crossDockGuidePath} style={linkStyle}>
                    Port of Charleston cross docking
                  </Link>{" "}
                  guide.
                </>
              }
            />
          </div>
        </div>
      </section>

      <section
        id="quote-documents"
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>What to send</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 760,
            }}
          >
            A quote starts from the routing guide, the inbound shape, and
            the outbound destinations.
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
            This page does not publish a rate. The dock plan is quoted
            from the routing guide, the inbound shape, and the outbound
            destinations. If a retailer has a compliance manual, share it
            before the first load. Labeling on a cross-dock can follow
            that routing guide: UCC-128 / GS1-128 case labels, pallet
            placards, an ASN (EDI 856) at tender, and BOLs in the format
            the carrier and the receiver expect. A transload uses that
            same dock sequence with the container as the inbound.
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
            For the inbound move, the{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>{" "}
            page asks for the booking, the vessel ETA, and the
            destination. The{" "}
            <Link href="/services/devanning" style={linkStyle}>
              devanning
            </Link>{" "}
            page asks for the bill of lading and the ETA. If one
            container has to leave as separate shipments, the{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              deconsolidation
            </Link>{" "}
            page asks for a master bill of lading, a manifest that shows
            which cartons or pallets belong to which destination, and any
            routing rules — by store, by DC, or by customer. Call{" "}
            {business.phoneDisplay}, email {business.email}, or use the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>
            . Hours published on the site are {businessHours.display}
          </p>
        </div>
      </section>

      <CardGrid
        eyebrowText="How a transload pairs"
        title="Drayage, bond, General Order, rework, a split, and FBA prep."
        items={[
          {
            label: "Drayage",
            body: (
              <>
                The inbound leg is{" "}
                <Link href="/services/drayage" style={linkStyle}>
                  drayage
                </Link>{" "}
                from Wando Welch, North Charleston Terminal, and Hugh K.
                Leatherman into either building. Once the container is
                available, the appointment is booked and a chassis is
                lined up — standard, tri-axle, or heavy-haul — so the box
                is not left accruing per diem or demurrage. The same crew
                that drayed the box can hand it straight to the unload.
                After the unload, the empty is returned and the chassis
                is split back to the originating terminal.
              </>
            ),
          },
          {
            label: "Bonded hold",
            body: (
              <>
                When the inbound is in bond and the outbound is also a
                bonded move, such as a move to another bonded facility or
                a re-export, that freight can cross the dock under bond
                without breaking the status. A Class 3 warehouse can also
                take an in-bond container off the terminal onto the
                bonded floor without breaking the bond. The buildings are
                a CBP Class 3{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded warehouse
                </Link>
                . Bonded storage itself is the voluntary hold, used when
                the freight should wait on duty rather than leave.
              </>
            ),
          },
          {
            label: "General Order",
            body: (
              <>
                General Order is the involuntary hold when freight goes
                unclaimed past the 15-day window. The buildings are a
                CBP-designated{" "}
                <Link href="/services/general-order" style={linkStyle}>
                  General Order
                </Link>{" "}
                facility. After CBP authorizes release, the freight can
                go to the importer, to a truck, or into another service
                on the floor such as devanning or cross-dock. When that
                next move is straight to outbound staging, it is the
                transload. The plain-language page is the{" "}
                <Link href={goGuidePath} style={linkStyle}>
                  General Order cargo
                </Link>{" "}
                guide.
              </>
            ),
          },
          {
            label: "Overweight reworking",
            body: (
              <>
                An overweight ocean container is too heavy to move
                legally on US highways as one load. The inbound dray uses
                a heavy-haul chassis. At the dock the cargo is
                hand-unloaded, re-palletized, and redistributed across
                outbound loads that each comply with 80,000 lb gross and
                34,000 lb tandem, weighed on a certified scale. That
                work is{" "}
                <Link
                  href="/services/overweight-reworking"
                  style={linkStyle}
                >
                  overweight container reworking
                </Link>
                . After those legal-weight loads are built, they can be
                staged for the outbound carriers.
              </>
            ),
          },
          {
            label: "Deconsolidation",
            body: (
              <>
                When one inbound container has to become several house
                BOLs, that split is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  Port of Charleston deconsolidation
                </Link>
                . Floor-loaded freight is devanned and piece-counted
                first, then sorted to destination. Palletized freight is
                broken down only as far as the manifest requires. A load
                can be split and then cross-docked, or it can wait until
                each destination is ready.
              </>
            ),
          },
          {
            label: "FBA prep",
            body: (
              <>
                Amazon FBA prep is inspection, FNSKU labeling,
                polybagging, and forwarding to Amazon&apos;s network.
                That work is booked as different work from a transload,
                and both can run in the same building. The container
                path for FBA is devan and prep in one facility. See{" "}
                <Link href="/services/fba-prep" style={linkStyle}>
                  Amazon FBA prep in Charleston, SC
                </Link>
                . The walkthrough from the terminal to Amazon is the{" "}
                <Link href={fbaGuidePath} style={linkStyle}>
                  Port of Charleston to Amazon FBA
                </Link>{" "}
                guide.
              </>
            ),
          },
        ]}
      />

      <FaqList
        title="Questions about the transloading warehouse, Port of Charleston SC."
        items={FAQ}
      />

      <ServiceClose
        eyebrowText="A container coming off a Charleston terminal?"
        title="Send the routing guide, the inbound shape, and the outbound destinations."
      />
    </>
  );
}

function ChoiceCard({
  title,
  body,
}: {
  title: string;
  body: ReactNode;
}) {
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
        {title}
      </h3>
      <div
        style={{
          fontFamily: fonts.body,
          fontSize: 15,
          lineHeight: 1.6,
          color: colors.steel,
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
        <Link
          href={href}
          style={{ color: colors.ink, textDecoration: "underline" }}
        >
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
