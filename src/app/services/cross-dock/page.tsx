import type { Metadata } from "next";
import Link from "next/link";
import { HanahanLink } from "../../components/HanahanLink";
import { LadsonLink } from "../../components/LadsonLink";
import {
  business,
  buttonPrimary,
  buttonSecondary,
  cardStyle,
  colors,
  container,
  eyebrow,
  fonts,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
  transloadGuidePath,
} from "../../components/styles";

// Marker style for facts Greg still needs to confirm. Mirrors the
// dashed-orange chip used on /about, /services, /services/bonded-storage,
// /services/devanning, /services/overweight-reworking, and
// /services/drayage so missing data stays loud and is trivial to
// find-and-replace later.
const placeholder = {
  display: "inline-block",
  padding: "1px 8px",
  borderRadius: 4,
  border: `1px dashed ${colors.accent}`,
  background: "rgba(217,106,44,0.08)",
  color: colors.accentDeep,
  fontFamily: fonts.mono,
  fontSize: "0.85em",
  letterSpacing: "0.02em",
} as const;

// Fifth dedicated service sub-page. Mirrors the cross-dock section on
// /services but expanded into a full page with its own H1, deeper
// metadata, a step-by-step process, "when to use it" reasons, capacity
// detail, and FAQ. Cross-dock is the speed-of-handoff service — when
// transit time matters more than storage cost. Pairs naturally with
// drayage on the inbound side and pick-pack / parcel on the outbound.

const TITLE = "Cross Docking Services in Charleston, SC | C&C";
const DESCRIPTION =
  "Charleston cross dock with same-day cross docking at Ladson and Hanahan, near the Port of Charleston. Drayage from Wando Welch, NCT, and Leatherman.";

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: DESCRIPTION,
  alternates: {
    canonical: "/services/cross-dock",
  },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    url: "/services/cross-dock",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "C&C Warehouse — cross-dock, sort, and tender near the Port of Charleston",
      },
    ],
  },
};

// Per-page Service JSON-LD (added 2026-05-09 daily SEO pass).
// provider.@id points at the parent LocalBusiness defined in src/app/layout.tsx.
const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.candcwarehouse.com/services/cross-dock#service",
  "serviceType": "Cross-Dock Services",
  "name": "Charleston Cross Dock at the Port of Charleston",
  "description": DESCRIPTION,
  "url": "https://www.candcwarehouse.com/services/cross-dock",
  "provider": {
    "@id": "https://www.candcwarehouse.com/#localbusiness"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Ladson"
    },
    {
      "@type": "City",
      "name": "Hanahan"
    },
    {
      "@type": "City",
      "name": "Charleston"
    },
    {
      "@type": "City",
      "name": "North Charleston"
    },
    {
      "@type": "City",
      "name": "Mount Pleasant"
    },
    {
      "@type": "AdministrativeArea",
      "name": "South Carolina"
    }
  ],
  "audience": {
    "@type": "BusinessAudience",
    "name": "Importers, freight forwarders, and customs brokers using the Port of Charleston"
  }
};

const STEPS: { n: string; title: string; body: string }[] = [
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
];

const WHEN_TO_USE: { label: string; body: string }[] = [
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
];

type PublishedDrive = {
  label: string;
  name: string;
  distance: string;
  about: string;
  route: string;
};

function publishedDrive(drives: readonly PublishedDrive[], label: string) {
  const drive = drives.find((item) => item.label === label);
  if (!drive) {
    throw new Error(`Missing published drive for ${label}`);
  }
  return drive;
}

function driveSentence(drive: PublishedDrive) {
  const route = drive.route.endsWith(".")
    ? drive.route.slice(0, -1)
    : drive.route;
  return `${drive.name} is ${drive.about}, ${route}`;
}

const hanahanWando = publishedDrive(hanahanLocation.drives, "Wando Welch");
const hanahanNct = publishedDrive(hanahanLocation.drives, "NCT");
const hanahanLeatherman = publishedDrive(hanahanLocation.drives, "Leatherman");
const ladsonWando = publishedDrive(ladsonLocation.drives, "Wando Welch");
const ladsonNct = publishedDrive(ladsonLocation.drives, "NCT");
const ladsonLeatherman = publishedDrive(ladsonLocation.drives, "Leatherman");

const hanahanOcean = [hanahanWando, hanahanNct, hanahanLeatherman]
  .map(driveSentence)
  .join(". ");
const ladsonOcean = [ladsonWando, ladsonNct, ladsonLeatherman]
  .map(driveSentence)
  .join(". ");

const SPEED_ANSWER =
  "Same-day when the inbound and outbound windows align — the cargo is in the door, sorted, and out again before the next shift. When the outbound carrier doesn't pull until the following day we stage on the floor (not in rack) and tender at the booked appointment. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix.";

const WHERE_ANSWER = `Cross-dock runs from both buildings. The primary floor is the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}. The ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} is closer to the port terminals — the shortest drayage runs in our network. Inventory moves between both buildings as needed. Same WMS, same crew, same phone number.`;

const PORT_ANSWER = `Yes. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg into either building. Published drive distances from Hanahan: ${hanahanOcean}. From Ladson: ${ladsonOcean}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`;

const CLOSER_ANSWER = `Hanahan. That building is closer to the port terminals — the shortest drayage runs in our network. Hugh K. Leatherman is ${hanahanLeatherman.about} — the closest terminal to the Hanahan facility. North Charleston Terminal is ${hanahanNct.about}. Wando Welch is ${hanahanWando.about}. Ladson is the primary building, with published runs of ${ladsonWando.about} to Wando Welch, ${ladsonNct.about} to North Charleston Terminal, and ${ladsonLeatherman.about} to Hugh K. Leatherman.`;

// Transloading is the port-direct devan + cross-dock already described
// above — same buildings, same crew pattern, same bond rule. Plain
// strings so the visible FAQ and the FAQPage JSON-LD stay identical.
const TRANSLOAD_WHAT =
  "Container transloading in Charleston is the port-direct devan and cross-dock. The container comes off the chassis, is devanned on the dock, and the freight moves straight to outbound staging — no put-away, no rack pull, no second touch. It pairs with the same-crew drayage and devan pattern. The cargo touches the warehouse floor, but it doesn't dwell.";

const TRANSLOAD_WHERE = `Transloading runs from both buildings. The primary floor is the ${ladsonLocation.facilityName} at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}. The ${hanahanLocation.facilityName} at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} is closer to the port terminals — the shortest drayage runs in our network. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg. Same-day when the inbound and outbound windows align. When the outbound carrier doesn't pull until the following day we stage on the floor (not in rack) and tender at the booked appointment. Peak throughput across both locations is 30 containers/day. Devanning, reworking, and cross-dock are scaled by product mix. When the inbound is in-bond and the outbound is also a bonded move, we can cross-dock under bond without breaking the status.`;

const TRANSLOAD_FAQS: { q: string; a: string }[] = [
  {
    q: "What is container transloading in Charleston?",
    a: TRANSLOAD_WHAT,
  },
  {
    q: "Can you transload a container from the Port of Charleston?",
    a: `Yes. ${TRANSLOAD_WHERE}`,
  },
];

const PORT_FAQS: { q: string; a: string }[] = [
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

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "What is cross-docking?",
    a: (
      <>
        Cross-docking is when freight comes in on one dock, gets sorted
        and immediately tendered back out on another dock — without
        being put away into rack storage in between. The cargo touches
        the warehouse floor, but it doesn&rsquo;t dwell. It&rsquo;s
        the right shape when transit time matters more than storage
        cost.
      </>
    ),
  },
  ...TRANSLOAD_FAQS,
  {
    q: "How fast can you turn a cross-dock?",
    a: SPEED_ANSWER,
  },
  {
    q: "What sort criteria can you handle?",
    a: (
      <>
        By SKU, by store, by route, by customer, by retailer DC, or
        any combination — whatever the downstream system needs to
        receive cleanly. Pallet labels, carton labels, and BOLs come
        out in the format your receiving WMS expects, and ASNs fire to
        the receiving DC at tender so the dock door knows what&rsquo;s
        on the way.
      </>
    ),
  },
  {
    q: "Can the cargo come in by container and go out by truck?",
    a: (
      <>
        Yes — that&rsquo;s the most common shape. Container is{" "}
        <Link
          href="/services/drayage"
          style={{ color: colors.accent, textDecoration: "underline" }}
        >
          drayed
        </Link>{" "}
        from Wando Welch, NCT, or Leatherman, hand-unloaded at the dock
        (see{" "}
        <Link
          href="/services/devanning"
          style={{ color: colors.accent, textDecoration: "underline" }}
        >
          container devanning in Charleston
        </Link>
        ), and the freight moves directly to outbound staging for the
        carriers pulling that day. One handoff instead of three.
      </>
    ),
  },
  {
    q: "Can you handle retailer-compliant labeling and ASNs?",
    a: (
      <>
        Yes. We work to the receiving party&rsquo;s routing guide —
        UCC-128 / GS1-128 case labels, pallet placards, ASN (EDI 856)
        firing to the receiving DC at tender, and BOLs in the format
        the carrier and the receiver expect. If your retailer has a
        specific compliance manual, share it before the first load and
        we&rsquo;ll build the dock plan against it.
      </>
    ),
  },
  {
    q: "Can cross-dock cargo stay in bond?",
    a: (
      <>
        Yes — when the inbound is in-bond and the outbound is also a
        bonded move (e.g. headed to another bonded facility or for
        re-export), we can cross-dock under bond without breaking the
        status. See{" "}
        <Link
          href="/services/bonded-storage"
          style={{ color: colors.accent, textDecoration: "underline" }}
        >
          bonded storage
        </Link>{" "}
        for what determines whether bond carries through versus needing
        a formal entry at receipt.
      </>
    ),
  },
  ...PORT_FAQS,
];

// FAQPage JSON-LD built verbatim from the on-page FAQ copy below
// (plain-text mirror). Keep in sync if the FAQ answers change.
// Breadcrumb structured data mirroring the visible Services / Cross-dock trail.
const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://www.candcwarehouse.com",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Services",
      "item": "https://www.candcwarehouse.com/services",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "Cross-dock",
      "item": "https://www.candcwarehouse.com/services/cross-dock",
    },
  ],
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is cross-docking?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cross-docking is when freight comes in on one dock, gets sorted and immediately tendered back out on another dock — without being put away into rack storage in between. The cargo touches the warehouse floor, but it doesn't dwell. It's the right shape when transit time matters more than storage cost."
      }
    },
    ...TRANSLOAD_FAQS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
    {
      "@type": "Question",
      "name": "How fast can you turn a cross-dock?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": SPEED_ANSWER
      }
    },
    {
      "@type": "Question",
      "name": "What sort criteria can you handle?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "By SKU, by store, by route, by customer, by retailer DC, or any combination — whatever the downstream system needs to receive cleanly. Pallet labels, carton labels, and BOLs come out in the format your receiving WMS expects, and ASNs fire to the receiving DC at tender so the dock door knows what's on the way."
      }
    },
    {
      "@type": "Question",
      "name": "Can the cargo come in by container and go out by truck?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — that's the most common shape. The container is drayed from Wando Welch, NCT, or Leatherman, hand-unloaded at the dock, and the freight moves directly to outbound staging for the carriers pulling that day. One handoff instead of three."
      }
    },
    {
      "@type": "Question",
      "name": "Can you handle retailer-compliant labeling and ASNs?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. We work to the receiving party's routing guide — UCC-128 / GS1-128 case labels, pallet placards, ASN (EDI 856) firing to the receiving DC at tender, and BOLs in the format the carrier and the receiver expect. If your retailer has a specific compliance manual, share it before the first load and we'll build the dock plan against it."
      }
    },
    {
      "@type": "Question",
      "name": "Can cross-dock cargo stay in bond?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes — when the inbound is in-bond and the outbound is also a bonded move (e.g. headed to another bonded facility or for re-export), we can cross-dock under bond without breaking the status."
      }
    },
    ...PORT_FAQS.map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a,
      },
    })),
  ]
};

export default function CrossDockPage() {
  return (
    <>
      <script
        type="application/ld+json"
        id="service-jsonld"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        id="faq-jsonld"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        id="breadcrumb-jsonld"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Hero */}
      <section
        style={{
          padding: "88px 0 56px",
          background: "linear-gradient(180deg, #fafaf7 0%, #f3efe7 100%)",
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          {/* Breadcrumb */}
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
            <Link
              href="/services"
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Services
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>Cross-dock</span>
          </nav>

          <div style={eyebrow}>Cross docking services</div>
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
            Cross Docking Services in Charleston, SC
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
            In one dock, sorted on the floor, out the other side same day.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 22,
              maxWidth: 760,
            }}
          >
            Same-day cross docking in Charleston at the{" "}
            <LadsonLink>{ladsonLocation.query}</LadsonLink> and the{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink> — receive, sort,
            and tender freight back out without warehousing it in
            between. Inbound drayage runs from Wando Welch, North
            Charleston Terminal, and Hugh K. Leatherman. Built for retail
            compliance windows, DC-bypass moves, and time-defined
            consolidations since {business.foundedYear}. Container
            transloading is the port-direct version: container off the
            chassis, devanned on the dock, straight to outbound staging.
            Both floors are the{" "}
            <Link
              href={threePlPath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              3PL warehouse in Charleston, SC
            </Link>
            .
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

      {/* The basics — fact strip */}
      <section style={{ padding: "48px 0 16px" }}>
        <div style={container}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 18,
            }}
          >
            <FactCard label="Turn time" value="Same-day when windows align" />
            <FactCard label="Sort criteria" value="SKU · store · route · DC" />
            <FactCard label="Documentation" value="Labels · BOLs · ASNs" />
            <FactCard label="Bond status" value="Carries through when both legs are bonded" />
          </div>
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
              maxWidth: 720,
            }}
          >
            Charleston cross dock, from both buildings.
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
            Cross-dock in Charleston runs from both floors. The primary
            building is the{" "}
            <LadsonLink>{ladsonLocation.query}</LadsonLink>,{" "}
            {ladsonLocation.sqft} sq ft at {ladsonLocation.street}. The{" "}
            <HanahanLink>{hanahanLocation.query}</HanahanLink>,{" "}
            {hanahanLocation.sqft} sq ft at {hanahanLocation.street}, is
            closer to the port terminals — the shortest drayage runs in
            our network. Inventory moves between both buildings as needed.
            Same WMS, same crew, same phone number. Inbound{" "}
            <Link
              href="/services/drayage"
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              drayage
            </Link>{" "}
            is from Wando Welch, North Charleston Terminal, and Hugh K.
            Leatherman. The miles below are the per-building figures
            already published on the{" "}
            <Link
              href="/facility"
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              facility page
            </Link>{" "}
            and the{" "}
            <Link
              href={terminalsGuidePath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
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
            Authority ocean terminals. Peak throughput across both
            locations is 30 containers/day. Devanning, reworking, and
            cross-dock are scaled by product mix.
          </p>
        </div>
      </section>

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
            <Link
              href="/services/transloading"
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              transloading warehouse near the Port of Charleston, SC
            </Link>
            . A plain-language walkthrough — how it differs from cross-dock,
            devanning, and deconsolidation, and how the container moves from
            Wando Welch, North Charleston Terminal, and Hugh K. Leatherman —
            is the{" "}
            <Link
              href={transloadGuidePath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              transloading Charleston
            </Link>{" "}
            guide.
          </p>
        </div>
      </section>

      {/* How it works — 4-step sequence */}
      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>How it works</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            From inbound gate to outbound seal in four steps.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16.5,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 720,
            }}
          >
            Cross-dock isn&rsquo;t put-away in a hurry — it&rsquo;s a
            different dock plan from the start. Cargo is staged for
            movement, sort criteria are loaded before the inbound
            arrives, and the outbound carriers are sequenced against
            the sort.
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
            {STEPS.map((s) => (
              <li
                key={s.n}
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
                  STEP {s.n}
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
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    color: colors.steel,
                    marginTop: 10,
                  }}
                >
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* When to use it */}
      <section
        style={{
          padding: "56px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>When cross-dock earns its keep</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            Four situations where the no-storage shape pays off.
          </h2>

          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            {WHEN_TO_USE.map((w) => (
              <div
                key={w.label}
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
                  {w.label}
                </div>
                <p
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 15,
                    lineHeight: 1.6,
                    color: colors.ink,
                    marginTop: 8,
                  }}
                >
                  {w.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capacity / what we offer */}
      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>Capacity & coverage</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            What you get when you cross-dock with us.
          </h2>

          <div
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 18,
            }}
          >
            <CapCard
              label="Throughput"
              body={
                <>
                  Peak throughput across both locations: 30 containers/day.
                  Devanning, reworking, and cross-dock are scaled by
                  product mix. Door count and dock space scale with the
                  schedule — share the volume profile and we plan the
                  dock plan to it.
                </>
              }
            />
            <CapCard
              label="Sort criteria"
              body="By SKU, by store, by route, by customer, by retailer DC. Mix as needed — the same load can split into store-level pallets for retail and route-level pallets for the rest."
            />
            <CapCard
              label="Labeling + BOLs"
              body="UCC-128 / GS1-128 case labels, pallet placards, retailer-compliant pallet build, and BOLs in the format the carrier and the receiver expect. Routing guides honored."
            />
            <CapCard
              label="ASN out"
              body="Outbound ASN (EDI 856) fired to the receiving DC at tender so the dock door knows what's on the way. EDI handled through your trading-partner setup or a third-party translator if you don't have one."
            />
            <CapCard
              label="Port-direct flow"
              body={
                <>
                  Cross-dock pairs naturally with{" "}
                  <Link
                    href="/services/drayage"
                    style={{
                      color: colors.accent,
                      textDecoration: "underline",
                    }}
                  >
                    drayage
                  </Link>{" "}
                  and{" "}
                  <Link
                    href="/services/devanning"
                    style={{
                      color: colors.accent,
                      textDecoration: "underline",
                    }}
                  >
                    container devanning in Charleston
                  </Link>{" "}
                  — container off the chassis, hand-unloaded on the
                  dock, sorted to outbound staging, gone same day. When
                  one inbound container has to become several house BOLs,
                  that split is{" "}
                  <Link
                    href="/services/deconsolidation"
                    style={{
                      color: colors.accent,
                      textDecoration: "underline",
                    }}
                  >
                    Port of Charleston deconsolidation
                  </Link>
                  .
                </>
              }
            />
            <CapCard
              label="Cargo insurance"
              body={
                <>
                  Warehouse legal liability and cargo coverage on
                  freight while it&rsquo;s on the dock — limits at{" "}
                  $2,000,000.
                </>
              }
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        style={{
          padding: "56px 0 72px",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>FAQ</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            Questions importers and retail vendors usually ask first.
          </h2>

          <div
            style={{
              marginTop: 28,
              display: "grid",
              gap: 14,
              maxWidth: 880,
            }}
          >
            {FAQ.map((f) => (
              <details
                key={f.q}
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
                  {f.q}
                </summary>
                <div
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: colors.steel,
                    marginTop: 12,
                  }}
                >
                  {f.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          padding: "72px 0 88px",
          background: colors.paper,
          borderTop: `1px solid ${colors.line}`,
        }}
      >
        <div style={{ ...container, textAlign: "center" }}>
          <div style={eyebrow}>Tight retailer window or a port-direct flow?</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3.2vw, 36px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
              marginLeft: "auto",
              marginRight: "auto",
            }}
          >
            Send the routing guide, the inbound shape, and the
            outbound destinations — we&rsquo;ll quote the dock plan.
          </h2>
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
              Start a quote
            </Link>
            <Link
              href="/services"
              className="cta-secondary"
              style={buttonSecondary}
            >
              All services
            </Link>
          </div>

          <aside
            style={{
              ...cardStyle,
              maxWidth: 640,
              margin: "44px auto 0",
              textAlign: "left",
            }}
          >
            <div style={eyebrow}>The basics</div>
            <dl
              style={{
                marginTop: 18,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                rowGap: 16,
                columnGap: 18,
                marginBlockEnd: 0,
              }}
            >
              <Fact label="Founded" value={`${business.foundedYear}`} />
              <Fact label="Ownership" value="Family-run" />
              <Fact
                label="Location"
                value={`${business.city}, ${business.state}`}
              />
              <Fact label="CBP status" value="Class 3 Bonded" />
              <Fact label="GO facility" value="CBP-designated" />
              <Fact
                label="Team experience"
                value={`${business.teamExperienceYears}+ yrs combined`}
              />
            </dl>
          </aside>
        </div>
      </section>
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
  const ocean = drives.filter((drive) => drive.label !== "Inland Port Greer");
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

function FactCard({ label, value }: { label: string; value: string }) {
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

function CapCard({
  label,
  body,
}: {
  label: string;
  body: React.ReactNode;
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

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt
        style={{
          fontFamily: fonts.mono,
          fontSize: 11,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: colors.steel,
        }}
      >
        {label}
      </dt>
      <dd
        style={{
          fontFamily: fonts.heading,
          fontSize: 17,
          fontWeight: 600,
          color: colors.ink,
          marginTop: 4,
          marginLeft: 0,
        }}
      >
        {value}
      </dd>
    </div>
  );
}
