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
// this page's prior copy, /services, /services/wms, /services/fba-prep,
// /services/cross-dock, /services/deconsolidation, /services/devanning,
// /services/drayage, /services/bonded-storage, /services/general-order,
// /facility, /faq, /3pl-charleston-sc, /quote, and the location
// constants. No rate, fee, turn time, order volume, capacity claim
// beyond figures already published, certification, software vendor,
// or customer is added.

const PATH = "/services/pick-pack";
// 57 characters. The query leads, then order fulfillment, then "| C&C".
// `absolute` keeps the layout template from appending the business name.
const TITLE = "Pick and Pack in Charleston, SC | Order Fulfillment | C&C";
// 152 characters. Same lead phrase, then e-commerce fulfillment and both buildings.
const DESCRIPTION =
  "Pick and pack e-commerce fulfillment in Charleston, SC. Each, case, or pallet picks packed to your spec, tendered parcel or LTL from Ladson and Hanahan.";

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
        alt: "C&C Warehouse — pick and pack order fulfillment near the Port of Charleston",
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

const DEFINITION_ANSWER =
  "Pick and pack is order fulfillment. Stock is pulled from the rack at the quantity on the order — each, inner, case, or pallet — packed to the packout spec, labeled, and tendered to the carrier chosen for that order. At C&C the picks are routed off the WMS, so the count and the order stay on the same record. This is e-commerce fulfillment and DC replenishment from the same buildings that receive the inbound freight, not a second warehouse that has to be restocked after the container is unloaded.";

const HOW_ANSWER = `Pick and pack at ${business.name} runs from the same floors that hold the inventory. The order hits the WMS as an each, inner, case, or pallet pick. Stock comes off the rack at the quantity on the order. Cartons still on bond are not picked for a domestic order until they are withdrawn. The pack is carton or pallet, labeled to the retailer or carrier rules on the account. The shipment is then tendered parcel or LTL on daily pickup windows already set with the major carriers, and the shipment closes against the WMS balance. Fulfillment stays in the building with the inventory so the pick and the count are the same conversation.`;

const PICKS_ANSWER =
  "Each, inner, case, or pallet. The WMS routes the pick. The warehouse does not pull from a paper list that can drift from the balance. An each pick is the unit on the order. An inner is the inner pack. A case pick is the carton. A pallet pick is the pallet. The quantity on the order is the quantity that comes off the rack. Lot and serial numbers are tracked when the product has them, so a pick that needs that identity can stay on the same record as the receipt.";

const TENDER_ANSWER =
  "Parcel and LTL. Daily pickup windows are already in place with the major carriers. A carrier rate card is not published; freight cost is quoted with the order profile. Parcel is the small-package tender. LTL is the less-than-truckload tender. The carrier on the order is the carrier the shipment is tendered to. After the pack, the shipment closes against the WMS balance so the on-hand count and the outbound order stay on the same record.";

const WMS_ANSWER = `Receive, putaway, pick, and ship are tracked in a warehouse management system, not on a spreadsheet. Picks are routed off that WMS — each, inner, case, or pallet — and the shipment closes the balance. The WMS is the record; pick and pack is the labor. On-hand, aging, in-and-out activity, and bond status are pulled on demand from the importer portal at ${business.portalHost}. Bonded, General Order, and free cargo show under one logon, for both ${ladsonLocation.city} and ${hanahanLocation.city}. Bond status is visible so a pick does not accidentally pull cartons that are still on bond. Lot and serial numbers are tracked when the product has them. The phone number is still ${business.phoneDisplay} when the portal is not the right tool.`;

const BOND_ANSWER =
  "Yes. That is the reason the work lives here. Importers land bulk through Charleston and want orders shipped from the same building as their bonded inventory. Bonded storage is voluntary: the importer or the broker elects to place cargo on bond. Duty is owed when goods enter for consumption, not while they sit here. Cargo can remain up to five years from the date of importation under the standard CBP rule. Bonded inventory is tracked at the SKU / lot level, and CBP permits partial withdrawals against the original entry, so a few pallets can be pulled for a domestic order while the rest stays on bond. A pick does not go out against cartons that are still on bond until the withdrawal is done. C&C is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — in Ladson and Hanahan.";

const GO_ANSWER =
  "General Order is the involuntary hold when freight goes unclaimed past the 15-day window at the port. C&C is a CBP-designated General Order facility in Ladson and Hanahan. Bonded, General Order, and free cargo are tracked side by side on the same WMS, under one logon. Release from General Order is a Customs process: the importer or broker files the entry, duties and related Customs charges are paid, and the warehouse charges on that shipment are settled. CBP then authorizes the release. After that release, the freight can go to the importer, to a truck, or into another service on the floor. A pick is order fulfillment from inventory that is available to ship. Cartons still on bond wait for the withdrawal. Freight still in General Order waits for the CBP release.";

const FBA_ANSWER =
  "No. FBA prep is labeling, polybagging, and forwarding to Amazon's network to Amazon's spec. Pick and pack is your orders to your customers or DCs. Both can run in the same building. They are booked as different work. Amazon stopped prepping seller inventory at its US fulfillment centers on January 1, 2026. Units that have to meet Amazon's labeling rules — inspection, FNSKU labeling, polybagging, bundling, and forwarding — are Amazon FBA prep, not this service. Counts for either path are on the WMS, with live counts in the customer portal.";

const CROSSDOCK_ANSWER =
  "No. Cross-dock is freight in on one dock, sorted on the floor, and tendered back out on another dock without being put away into rack storage. Pick and pack pulls stock from that rack — each, inner, case, or pallet — packs it to the order spec, and tenders it parcel or LTL. Cross-dock freight is staged for movement and is not put away into the rack this pick comes from. Deconsolidation is a different split: one master bill becomes several outbound shipments, each on its own house BOL, by customer, store, or region. Those jobs can run in the same building. They are booked as different work.";

const WHERE_ANSWER = `Pick and pack runs from both buildings. The primary floor is the ${ladsonLocation.facilityName}, ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The ${hanahanLocation.facilityName}, ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}, is closer to the port terminals — the shortest drayage runs in the network. Together the buildings are 90,000+ sq ft, with 3,000+ racked pallet positions across both buildings, plus floor-load capacity for oversized cargo. Inventory moves between both buildings as needed. Same WMS, same crew, same phone number. C&C is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in both cities.`;

const DISTANCE_ANSWER = `Published drive distances from the ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state}: ${oceanSentence(hanahanLocation.drives)}. From the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const CLOSER_ANSWER = `Hanahan. That building is closer to the port terminals — the shortest drayage runs in our network. Hugh K. Leatherman is ${hanahanLeatherman.about} — the closest terminal to the Hanahan facility. North Charleston Terminal is ${hanahanNct.about}. Wando Welch is ${hanahanWando.about}. Ladson is the primary building, with published runs of ${ladsonWando.about} to Wando Welch, ${ladsonNct.about} to North Charleston Terminal, and ${ladsonLeatherman.about} to Hugh K. Leatherman.`;

const PORT_ANSWER = `Yes. Bulk lands at the Port of Charleston. Inbound drayage is from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman into either building. The container can be devanned here, put away, and later picked as orders. Published drive distances from Hanahan: ${oceanSentence(hanahanLocation.drives)}. From Ladson: ${oceanSentence(ladsonLocation.drives)}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals. The orders should not have to move to a second warehouse just to be picked.`;

const LABEL_ANSWER =
  "Yes. Carton or pallet, labeled to the retailer or carrier rules on the account. If the spec is a routing guide, send it with the account setup so the first order is not the one that teaches the warehouse the label. The packout spec is part of the account, not a guess at the pack table.";

const PORTAL_ANSWER = `The same importer portal that shows on-hand inventory shows the movement, at ${business.portalHost}. On-hand, aging, in-and-out activity, and bond status are pulled on demand. If a count looks wrong, call ${business.phoneDisplay} with the order number.`;

const QUOTE_ANSWER = `This page does not publish a pick rate or a carrier rate card. Freight cost is quoted with the order profile. Send the order profile and the pack spec. If the spec is a routing guide, send it with the account setup. Call ${business.phoneDisplay}, email ${business.email}, or use the quote form. Hours published on the site are ${businessHours.display}`;

const FAQ: { q: string; a: string }[] = [
  {
    q: "What is pick and pack order fulfillment in Charleston, SC?",
    a: DEFINITION_ANSWER,
  },
  {
    q: "How does pick and pack work at C&C Warehouse?",
    a: HOW_ANSWER,
  },
  {
    q: "Do you pick each, inner, case, and pallet quantities?",
    a: PICKS_ANSWER,
  },
  {
    q: "Do you tender pick and pack orders as parcel or LTL?",
    a: TENDER_ANSWER,
  },
  {
    q: "How does pick and pack tie to WMS inventory tracking?",
    a: WMS_ANSWER,
  },
  {
    q: "Can you fulfill from bonded inventory?",
    a: BOND_ANSWER,
  },
  {
    q: "How does General Order cargo relate to a pick?",
    a: GO_ANSWER,
  },
  {
    q: "Is Amazon FBA prep the same service as pick and pack?",
    a: FBA_ANSWER,
  },
  {
    q: "How is pick and pack different from cross-dock and deconsolidation?",
    a: CROSSDOCK_ANSWER,
  },
  {
    q: "Where do you run pick and pack in Charleston, SC?",
    a: `${WHERE_ANSWER} ${CLOSER_ANSWER}`,
  },
  {
    q: "How far is the fulfillment floor from the Port of Charleston terminals?",
    a: `${DISTANCE_ANSWER} ${PORT_ANSWER}`,
  },
  {
    q: "Do you pack to a retailer spec?",
    a: LABEL_ANSWER,
  },
  {
    q: "How do I see what was picked?",
    a: PORTAL_ANSWER,
  },
  {
    q: "How do I request a quote for pick and pack?",
    a: QUOTE_ANSWER,
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `https://www.candcwarehouse.com${PATH}#service`,
  serviceType: "Pick and Pack Fulfillment",
  name: "Pick and Pack Fulfillment in Charleston, SC",
  alternateName: [
    "Pick and pack Charleston SC",
    "Order fulfillment Charleston SC",
    "E-commerce fulfillment Charleston SC",
    "Pick and pack fulfillment near the Port of Charleston",
  ],
  description: DESCRIPTION,
  url: `https://www.candcwarehouse.com${PATH}`,
  provider: { "@id": "https://www.candcwarehouse.com/#localbusiness" },
  areaServed,
  audience: {
    "@type": "BusinessAudience",
    name: "Importers who land bulk in Charleston and want orders shipped from the same warehouse",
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

export default function PickPackPage() {
  return (
    <>
      <JsonLd id="service-jsonld" data={serviceJsonLd} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />
      <JsonLd
        id="breadcrumb-jsonld"
        data={breadcrumbJsonLd("Pick and pack", PATH)}
      />

      <ServiceHero
        crumb="Pick and pack"
        eyebrowText="Order fulfillment · Port of Charleston"
        title="Pick and Pack Fulfillment in Charleston, SC"
        slogan="Orders pulled from the same floor as the container they came in on."
        lede={
          <>
            <p style={{ margin: 0 }}>
              Pick and pack in Charleston, SC is order fulfillment from the
              same buildings that receive the inbound freight. Bulk lands at
              the Port of Charleston. Orders leave as parcel or LTL from the{" "}
              <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
              <HanahanLink>{hanahanLocation.query}</HanahanLink>. Picks are
              routed off the{" "}
              <Link href="/services/wms" style={linkStyle}>
                WMS
              </Link>{" "}
              — each, inner, case, or pallet — packed to your spec, and
              tendered on carriers that already pick up here.{" "}
              {business.name} has been family-run since {business.foundedYear}.
              This floor is part of the{" "}
              <Link href={threePlPath} style={linkStyle}>
                3PL warehouse in Charleston, SC
              </Link>
              .
            </p>
            <p style={{ margin: "16px 0 0" }}>
              Units that have to meet Amazon&rsquo;s labeling rules are{" "}
              <Link href="/services/fba-prep" style={linkStyle}>
                Amazon FBA prep in Charleston, SC
              </Link>
              , not this service. Both can run in the same building. They are
              booked as different work. A quote starts from the order profile
              and the pack spec on the{" "}
              <Link href="/quote" style={linkStyle}>
                quote form
              </Link>
              .
            </p>
          </>
        }
      />

      <FactStrip
        items={[
          { label: "Picks", value: "Each, inner, case, pallet" },
          { label: "Pack", value: "Your spec" },
          { label: "Tender", value: "Parcel and LTL" },
          { label: "Record", value: "Same WMS as the inventory" },
        ]}
      />

      <section
        id="what-pick-and-pack-involves"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>On this floor</div>
          <h2 style={h2Style}>
            What pick and pack in Charleston, SC involves at this facility.
          </h2>
          <p style={ledeStyle}>{DEFINITION_ANSWER}</p>
          <p style={ledeStyle}>{HOW_ANSWER}</p>
          <p style={ledeStyle}>
            The longer record of those counts is{" "}
            <Link href="/services/wms" style={linkStyle}>
              WMS-tracked inventory
            </Link>
            . The inbound container move from Wando Welch, North Charleston
            Terminal, and Hugh K. Leatherman is{" "}
            <Link href="/services/drayage" style={linkStyle}>
              Port of Charleston drayage
            </Link>
            . Freight that should leave without a rack pull is{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            , not this pick.
          </p>
        </div>
      </section>

      <StepGrid
        eyebrowText="How an order moves"
        title="From a balance on the portal to a carrier scan."
        lede="Fulfillment stays in the building with the inventory so the pick and the count are the same conversation."
        steps={[
          {
            n: "01",
            title: "The order hits the WMS",
            body: "Each, inner, case, or pallet. The pick is routed off the system that holds the on-hand balance, including bond status.",
          },
          {
            n: "02",
            title: "We pull it",
            body: "Stock comes off the rack at the quantity on the order. Cartons still on bond are not picked for a domestic order until they are withdrawn.",
          },
          {
            n: "03",
            title: "We pack to your spec",
            body: "Carton or pallet, labeled to your retailer or carrier rules. The packout spec is part of the account, not a guess at the pack table.",
          },
          {
            n: "04",
            title: "We tender it",
            body: "Parcel or LTL, on daily pickup windows already set with the major carriers. The shipment closes against the WMS balance.",
          },
        ]}
      />

      <CardGrid
        tone="deep"
        eyebrowText="When pick and pack belongs at the port"
        title="Built for importers, not for a separate fulfillment shed."
        items={[
          {
            label: "Bulk in, orders out",
            body: "The container is devanned here. The orders should not have to move to a second warehouse just to be picked.",
          },
          {
            label: "Bonded stock",
            body: "Some of the inventory is still on bond. Fulfillment on the same floor means a pick can respect that status.",
          },
          {
            label: "Retailer labels",
            body: "Carton or pallet, labeled the way the routing guide says. Send the guide before the first order.",
          },
          {
            label: "Not an FBA forward",
            body: (
              <>
                Amazon&apos;s prep rules are a different service. Pick and pack
                is your order, your customer, your carrier. That prep line is{" "}
                <Link href="/services/fba-prep" style={linkStyle}>
                  Amazon FBA prep in Charleston, SC
                </Link>
                .
              </>
            ),
          },
        ]}
      />

      <section
        id="each-case-pallet"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Pick types</div>
          <h2 style={h2Style}>Each, inner, case, and pallet picks.</h2>
          <p style={ledeStyle}>{PICKS_ANSWER}</p>
          <p style={ledeStyle}>
            The facility page states 3,000+ racked pallet positions across
            both buildings, plus floor-load capacity for oversized cargo.
            That rack is where put-away freight sits until an order pulls it.
            Cross-dock freight is staged for movement and is not put away
            into that rack. Combined, the two buildings are 90,000+ sq ft.
            The count the pick uses is the on-hand balance on the{" "}
            <Link href="/services/wms" style={linkStyle}>
              WMS
            </Link>
            , not a paper list.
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
              label="Each"
              body="The unit on the order. The WMS routes the pick at that quantity, and the shipment closes the balance."
            />
            <DetailCard
              label="Inner"
              body="The inner pack, when the order is written that way. The pick still comes off the same WMS record as the on-hand count."
            />
            <DetailCard
              label="Case"
              body="The carton. Case picks are routed off the WMS the same way as each and pallet picks."
            />
            <DetailCard
              label="Pallet"
              body="The pallet. Pallet picks stay on the same record as the inventory, including bond status."
            />
          </div>
        </div>
      </section>

      <section
        id="parcel-or-ltl"
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Tender</div>
          <h2 style={h2Style}>Parcel vs LTL tendering.</h2>
          <p style={ledeStyle}>{TENDER_ANSWER}</p>
          <p style={ledeStyle}>
            Packout is carton or pallet, labeled to the retailer or carrier
            rules on the account. Daily pickup windows are already in place
            with the major carriers. This page does not publish a carrier
            rate card. Freight cost is quoted with the order profile. Send
            that profile and the pack spec on the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>
            , or call {business.phoneDisplay}. Hours published on the site
            are {businessHours.display}
          </p>
        </div>
      </section>

      <section
        id="wms-inventory"
        style={{
          padding: "56px 0",
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>The record</div>
          <h2 style={h2Style}>How pick and pack ties to WMS inventory tracking.</h2>
          <p style={ledeStyle}>{WMS_ANSWER}</p>
          <p style={ledeStyle}>
            Inventory is received, put away, picked, and shipped in that
            system. Bond status travels with putaway, so bonded cartons are
            not mixed into a free-cargo pick face. Both the{" "}
            <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink> are on the
            system. The service page for that record is{" "}
            <Link href="/services/wms" style={linkStyle}>
              WMS inventory tracking in Charleston, SC
            </Link>
            . The portal is{" "}
            <a href={business.portalUrl} style={linkStyle}>
              {business.portalHost}
            </a>
            .
          </p>
        </div>
      </section>

      <section
        id="bonded-and-go"
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Bonded and General Order</div>
          <h2 style={h2Style}>
            Picks from bonded inventory, and how General Order sits beside it.
          </h2>
          <p style={ledeStyle}>{BOND_ANSWER}</p>
          <p style={ledeStyle}>
            The Class 3 hold itself is{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            . Partial withdrawals are allowed, so some of a container can be
            withdrawn for orders while the rest stays on bond. {GO_ANSWER}
          </p>
          <p style={ledeStyle}>
            General Order storage is covered on the{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order warehouse
            </Link>{" "}
            page. Bonded, General Order, and free cargo show under one logon
            on the WMS, for both buildings.
          </p>
        </div>
      </section>

      <CardGrid
        eyebrowText="Related floor work"
        title="How pick and pack connects to the other services."
        items={[
          {
            label: "WMS",
            body: (
              <>
                Receive, putaway, pick, and ship are tracked in a warehouse
                management system. The WMS is the record; pick and pack is
                the labor. See{" "}
                <Link href="/services/wms" style={linkStyle}>
                  WMS-tracked inventory
                </Link>
                .
              </>
            ),
          },
          {
            label: "Amazon FBA prep",
            body: (
              <>
                Inspection, FNSKU labeling, polybagging, and forwarding to
                Amazon&apos;s network. It is booked as different work from
                pick and pack, and both can run in the same building. See{" "}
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
          {
            label: "Cross-dock",
            body: (
              <>
                Freight in on one dock, sorted on the floor, and tendered
                back out without being put away into rack storage. That
                speed pattern is{" "}
                <Link href="/services/cross-dock" style={linkStyle}>
                  cross docking in Charleston, SC
                </Link>
                . Pick and pack pulls from the rack the cross-dock does not
                use.
              </>
            ),
          },
          {
            label: "Drayage",
            body: (
              <>
                The short haul from Wando Welch, North Charleston Terminal,
                and Hugh K. Leatherman into either building. That inbound
                leg is{" "}
                <Link href="/services/drayage" style={linkStyle}>
                  Port of Charleston drayage
                </Link>
                . After the container is unloaded and put away, orders can
                be picked from that inventory.
              </>
            ),
          },
          {
            label: "Devanning",
            body: (
              <>
                The hand-unload of an ocean container at the warehouse, with
                a piece-count audit against the bill of lading. After the
                count, freight can go to a rack. See{" "}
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
                One master bill becomes several outbound shipments, each on
                its own house BOL, by customer, store, or region. That split
                is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  container deconsolidation Charleston
                </Link>
                . A later each, case, or pallet pick from stored inventory
                is this page.
              </>
            ),
          },
          {
            label: "Bonded storage",
            body: (
              <>
                Class 3 is the importer&apos;s private bonded warehouse. Duty
                is owed when goods enter for consumption, not while they sit
                here. A pick does not go out against cartons that are still
                on bond until the withdrawal is done. See{" "}
                <Link href="/services/bonded-storage" style={linkStyle}>
                  bonded storage
                </Link>
                .
              </>
            ),
          },
          {
            label: "Charleston 3PL",
            body: (
              <>
                Pick and pack is one of the ten services on the{" "}
                <Link href={threePlPath} style={linkStyle}>
                  3PL warehouse in Charleston, SC
                </Link>
                . The same floors, the same WMS, and the same phone number
                cover the port work and the order that leaves afterward.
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
            This fulfillment floor runs from both buildings. The primary
            building is the <LadsonLink>{ladsonLocation.query}</LadsonLink>,{" "}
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
            phone number. C&amp;C is a CBP Class 3 bonded warehouse and a
            CBP-designated General Order facility in both cities. Inbound{" "}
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
            Authority ocean terminals. Hanahan is closer to the port
            terminals — the shortest drayage runs in our network. Orders
            still leave from whichever building holds the stock, on the same
            WMS.
          </p>
        </div>
      </section>

      <CardGrid
        eyebrowText="What is included"
        title="Labor on top of a count you can already see."
        items={[
          {
            label: "Pick types",
            body: "Each, inner, case, or pallet. The WMS routes the pick. We do not pull from a paper list that can drift from the balance.",
          },
          {
            label: "Packout",
            body: "To your spec. Carton or pallet. Labels follow your retailer or carrier rules.",
          },
          {
            label: "Carriers",
            body: "Parcel and LTL, with daily pickups already established. Carrier cost is quoted with the order profile, not listed as a rate card here.",
          },
          {
            label: "Same buildings",
            body: (
              <>
                The <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
                <HanahanLink>{hanahanLocation.query}</HanahanLink>. The
                facility page is the square footage; this page is the labor
                that ships from it.
              </>
            ),
          },
          {
            label: "Portal",
            body: `Movements show on ${business.portalHost}, the same login as on-hand inventory.`,
          },
          {
            label: "Cargo insurance",
            body: "Warehouse legal liability and cargo coverage on stored inventory — limits at $2,000,000.",
          },
          {
            label: "Related, not included",
            body: (
              <>
                Container unload is{" "}
                <Link href="/services/devanning" style={linkStyle}>
                  container devanning in Charleston
                </Link>
                . A one-box-to-many-destinations split is{" "}
                <Link href="/services/deconsolidation" style={linkStyle}>
                  container deconsolidation Charleston
                </Link>
                . Amazon labeling and forwarding is{" "}
                <Link href="/services/fba-prep" style={linkStyle}>
                  Amazon FBA prep
                </Link>
                .
              </>
            ),
          },
          {
            label: "How a quote starts",
            body: (
              <>
                Send the order profile and the pack spec. Call{" "}
                {business.phoneDisplay}, email {business.email}, or use the{" "}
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
        title="Questions about pick and pack in Charleston, SC."
        items={FAQ}
      />

      <ServiceClose
        eyebrowText="Orders that should ship from Charleston?"
        title="Send the order profile and the pack spec. We will quote the pick."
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
