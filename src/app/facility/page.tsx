import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "../components/service-blocks";
import { facilityPageJsonLd } from "../components/structured-data";
import {
  business,
  buttonPrimary,
  buttonSecondary,
  cardStyle,
  colors,
  container,
  crossDockGuidePath,
  eyebrow,
  fbaGuidePath,
  fonts,
  guidesPath,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlPath,
  transloadServicePath,
  warehouseSpaceGuidePath,
} from "../components/styles";

const linkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

const PATH = "/facility";
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

const TITLE = "Warehouse Space Ladson & Hanahan SC | C&C Warehouse";
// JSON-LD keeps the longer facility description already published on this page.
const DESCRIPTION =
  "Two facilities totaling 90,000+ sq ft with 3,000+ racked pallet positions, minutes from the Port of Charleston terminals. US Customs Bonded, General Order approved.";
// 145 characters. Same capacity, bond, and Port of Charleston facts.
const META_DESCRIPTION =
  "Two facilities totaling 90,000+ sq ft with 3,000+ racked pallet positions near the Port of Charleston. US Customs Bonded, General Order approved.";

const pageJsonLd = facilityPageJsonLd(SITE_URL, {
  name: TITLE,
  description: DESCRIPTION,
});

export const metadata: Metadata = {
  title: {
    absolute: TITLE,
  },
  description: META_DESCRIPTION,
  alternates: {
    canonical: PATH,
  },
  openGraph: {
    type: "website",
    siteName: business.name,
    locale: "en_US",
    url: PATH,
    title: TITLE,
    description: META_DESCRIPTION,
    images: [
      {
        url: "/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "C&C Warehouse — 90,000+ sq ft bonded & General Order facilities in Ladson and Hanahan, SC near the Port of Charleston",
      },
    ],
  },
};

const LOCATIONS = [
  {
    name: ladsonLocation.facilityName,
    badge: ladsonLocation.badge,
    image: ladsonLocation.image,
    imageAlt: ladsonLocation.imageAlt,
    address: ladsonLocation.street,
    cityState: `${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}`,
    sqft: ladsonLocation.sqft,
    href: ladsonLocation.path,
    detailsLabel: ladsonLocation.query,
    highlights: [
      {
        label: "Size",
        body: `${ladsonLocation.sqft} sq ft of bonded and general warehousing space.`,
      },
      {
        label: "Designation",
        body: "CBP Class 3 Bonded Warehouse. General Order approved.",
      },
      ...ladsonLocation.drives.map((drive) => ({
        label: drive.label,
        body: `${drive.distance} — ${drive.route}`,
      })),
    ],
  },
  {
    name: hanahanLocation.facilityName,
    badge: hanahanLocation.badge,
    image: hanahanLocation.image,
    imageAlt: hanahanLocation.imageAlt,
    address: hanahanLocation.street,
    cityState: `${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}`,
    sqft: hanahanLocation.sqft,
    href: hanahanLocation.path,
    detailsLabel: hanahanLocation.query,
    highlights: [
      {
        label: "Size",
        body: `${hanahanLocation.sqft} sq ft of additional warehouse capacity.`,
      },
      {
        label: "Location advantage",
        body: "Closer to the port terminals — shortest drayage runs in our network.",
      },
      ...hanahanLocation.drives.map((drive) => ({
        label: drive.label,
        body: `${drive.distance} — ${drive.route}`,
      })),
    ],
  },
];

const CAPABILITIES = [
  {
    label: "US Customs Bonded",
    body: "CBP Class 3 designation. Hold imported cargo on bond until you're ready to enter it for consumption.",
  },
  {
    label: "General Order approved",
    body: "CBP-designated GO facility. We receive, hold, and manage the release process for unclaimed freight.",
  },
  {
    label: "3,000+ racked positions",
    body: "Combined racked pallet positions across both facilities, plus floor-load capacity for oversized cargo.",
  },
  {
    label: "30 containers/day",
    body: (
      <>
        Peak throughput across both locations.{" "}
        <Link
          href="/services/devanning"
          style={{ color: colors.accent, textDecoration: "underline" }}
        >
          Container devanning in Charleston
        </Link>
        , reworking, and cross-dock scaled by product mix.
      </>
    ),
  },
  {
    label: "WMS-tracked inventory",
    body: "Real-time inventory with lot tracking, FIFO/FEFO rotation, and customer portal access.",
  },
  {
    label: "Port-proximate",
    body: (
      <>
        Both facilities sit within 25 miles of all three SC Ports Authority
        ocean terminals. Container transloading — off the chassis, devanned
        on the dock, straight to outbound staging — is the{" "}
        <Link
          href="/services/transloading"
          style={{ color: colors.accent, textDecoration: "underline" }}
        >
          transloading warehouse near the Port of Charleston, SC
        </Link>
        .
      </>
    ),
  },
];

export default function FacilityPage() {
  return (
    <>
      <JsonLd id="facility-jsonld" data={pageJsonLd} />

      {/* Hero */}
      <section
        style={{
          padding: "88px 0 64px",
          background:
            "linear-gradient(180deg, #fafaf7 0%, #f3efe7 100%)",
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Facility</div>
          <h1
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(36px, 4.8vw, 56px)",
              lineHeight: 1.08,
              fontWeight: 700,
              marginTop: 16,
              maxWidth: 820,
            }}
          >
            Warehouse Space in Ladson &amp; Hanahan, SC
          </h1>
          <p
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(20px, 2.4vw, 28px)",
              lineHeight: 1.25,
              fontWeight: 500,
              color: colors.inkSoft,
              marginTop: 14,
              maxWidth: 720,
            }}
          >
            90,000+ sq ft across two locations, minutes from the port.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 22,
              maxWidth: 680,
            }}
          >
            C&amp;C Warehouse operates out of two facilities in the
            Charleston metro — a {ladsonLocation.sqft} sq ft primary{" "}
            <Link
              href={ladsonLocation.path}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              {ladsonLocation.query}
            </Link>{" "}
            and a {hanahanLocation.sqft} sq ft{" "}
            <Link
              href={hanahanLocation.path}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              {hanahanLocation.query}
            </Link>
            . Those pages cover the operating warehouses, not commercial
            listings of space for lease. Both are US Customs Bonded
            and sit within easy drayage range of Wando Welch, NCT, and Hugh
            K. Leatherman terminals. Per-building miles, including Inland
            Port Greer, are on the{" "}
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
              display: "flex",
              gap: 12,
              marginTop: 28,
              flexWrap: "wrap",
            }}
          >
            <Link
              href="/quote"
              className="cta-primary"
              style={buttonPrimary}
            >
              Request a quote
            </Link>
            <Link
              href="/services"
              className="cta-secondary"
              style={buttonSecondary}
            >
              See what we do
            </Link>
          </div>
        </div>
      </section>

      {/* Location cards */}
      <section style={{ padding: "80px 0" }}>
        <div style={container}>
          <div style={eyebrow}>Our locations</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3.2vw, 36px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 700,
            }}
          >
            Two facilities, one team.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 16,
              lineHeight: 1.6,
              color: colors.steel,
              marginTop: 12,
              maxWidth: 620,
            }}
          >
            Inventory moves between both buildings as needed. Same WMS, same
            crew, same phone number. Together they are the{" "}
            <Link
              href={threePlPath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              third-party logistics warehouse in Charleston, SC
            </Link>
            .
          </p>

          <div
            style={{
              marginTop: 48,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(440px, 1fr))",
              gap: 28,
            }}
          >
            {LOCATIONS.map((loc) => (
              <article
                key={loc.name}
                style={{
                  ...cardStyle,
                  padding: 0,
                  overflow: "hidden",
                }}
              >
                <Image
                  src={loc.image}
                  alt={loc.imageAlt}
                  width={1500}
                  height={747}
                  style={{
                    width: "100%",
                    height: 220,
                    objectFit: "cover",
                    display: "block",
                    borderBottom: `1px solid ${colors.line}`,
                  }}
                />

                <div style={{ padding: 28 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: fonts.heading,
                        fontSize: 22,
                        fontWeight: 700,
                      }}
                    >
                      {loc.name}
                    </h3>
                    <span
                      style={{
                        fontFamily: fonts.mono,
                        fontSize: 11,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: colors.accent,
                        border: `1px solid ${colors.accent}`,
                        borderRadius: 4,
                        padding: "2px 8px",
                      }}
                    >
                      {loc.badge}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: fonts.body,
                      fontSize: 15,
                      color: colors.steel,
                      marginTop: 6,
                      lineHeight: 1.5,
                    }}
                  >
                    {loc.address}
                    <br />
                    {loc.cityState}
                  </div>
                  {"href" in loc && loc.href ? (
                    <Link
                      href={loc.href}
                      style={{
                        display: "inline-block",
                        marginTop: 10,
                        fontFamily: fonts.body,
                        fontSize: 15,
                        fontWeight: 600,
                        color: colors.accent,
                        textDecoration: "underline",
                      }}
                    >
                      {loc.detailsLabel}
                    </Link>
                  ) : null}

                  <div
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: 32,
                      fontWeight: 700,
                      color: colors.ink,
                      marginTop: 18,
                    }}
                  >
                    {loc.sqft} sq ft
                  </div>

                  <div
                    style={{
                      marginTop: 22,
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: 14,
                    }}
                  >
                    {loc.highlights.map((h) => (
                      <div
                        key={h.label}
                        style={{
                          padding: "12px 14px",
                          background: colors.paperDeep,
                          borderRadius: 8,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: fonts.mono,
                            fontSize: 11,
                            letterSpacing: "0.12em",
                            textTransform: "uppercase",
                            color: colors.accent,
                          }}
                        >
                          {h.label}
                        </div>
                        <div
                          style={{
                            fontFamily: fonts.body,
                            fontSize: 14,
                            color: colors.steel,
                            marginTop: 4,
                            lineHeight: 1.45,
                          }}
                        >
                          {h.body}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities strip */}
      <section
        style={{
          padding: "72px 0",
          background: colors.paperDeep,
          borderTop: `1px solid ${colors.line}`,
          borderBottom: `1px solid ${colors.line}`,
        }}
      >
        <div style={container}>
          <div style={eyebrow}>Combined capabilities</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3.2vw, 36px)",
              fontWeight: 700,
              marginTop: 10,
            }}
          >
            What both facilities share.
          </h2>

          <div
            style={{
              marginTop: 36,
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 18,
            }}
          >
            {CAPABILITIES.map((c) => (
              <div
                key={c.label}
                style={{
                  background: colors.paper,
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: 22,
                }}
              >
                <div
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 16,
                    fontWeight: 600,
                    color: colors.ink,
                  }}
                >
                  {c.label}
                </div>
                <div
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 14.5,
                    lineHeight: 1.55,
                    color: colors.steel,
                    marginTop: 6,
                  }}
                >
                  {c.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How importers and brokers use the two docks */}
      <section style={{ padding: "80px 0" }}>
        <div style={container}>
          <div style={eyebrow}>How the docks are used</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3.2vw, 36px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 760,
            }}
          >
            From the three port terminals to the Ladson and Hanahan floors.
          </h2>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 17,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 18,
              maxWidth: 760,
            }}
          >
            Importers, freight forwarders, and customs brokers use both docks
            for cargo coming off Wando Welch, North Charleston Terminal, and
            Hugh K. Leatherman. The primary building is the{" "}
            {ladsonLocation.sqft} sq ft Ladson facility. The secondary
            building is the {hanahanLocation.sqft} sq ft Hanahan facility,
            closer to the port terminals — the shortest drayage runs in our
            network.{" "}
            <Link href="/services/drayage" style={linkStyle}>
              Port of Charleston drayage
            </Link>{" "}
            is the inbound leg from those three SC Ports Authority terminals
            into either building. Both sit within 25 miles of all three ocean
            terminals.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 17,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            Fast-turn port work stays on the dock.{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              Cross docking in Charleston, SC
            </Link>{" "}
            is freight in on one dock, sorted, and tendered back out without
            being put away into rack storage.{" "}
            <Link href={transloadServicePath} style={linkStyle}>
              Transloading near the Port of Charleston
            </Link>{" "}
            is the port-direct version: the container comes off the chassis,
            is devanned on the dock, and the freight moves straight to
            outbound staging.{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              Container deconsolidation in Charleston, SC
            </Link>{" "}
            splits one inbound container or trailer into outbound shipments
            by customer, store, or region.{" "}
            <Link href="/services/overweight-reworking" style={linkStyle}>
              Overweight container reworking
            </Link>{" "}
            splits, re-palletizes, and redistributes cargo into highway-legal
            loads after drayage. Peak throughput across both locations is 30
            containers/day.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 17,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            Ongoing 3PL storage is the other path. Together the two buildings
            are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              3PL warehousing in Charleston, SC
            </Link>
            , with 90,000+ sq ft and 3,000+ racked pallet positions.{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              CBP Class 3 bonded storage
            </Link>{" "}
            holds imported cargo on bond until it is entered for consumption.{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order storage
            </Link>{" "}
            receives, holds, and manages the release of unclaimed freight.{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>{" "}
            — inspection, FNSKU labeling, polybagging, and forwarding — runs
            from the same dock. Inventory moves between both buildings as
            needed. Same WMS, same crew, same phone number.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 17,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            The{" "}
            <Link href={warehouseSpaceGuidePath} style={linkStyle}>
              Ladson &amp; Hanahan warehouse space guide
            </Link>{" "}
            compares leasing with using a public or 3PL warehouse. The{" "}
            <Link href={crossDockGuidePath} style={linkStyle}>
              Port of Charleston cross docking guide
            </Link>{" "}
            and the{" "}
            <Link href={fbaGuidePath} style={linkStyle}>
              Port of Charleston to Amazon FBA guide
            </Link>{" "}
            walk those two paths in plain language. The rest of the{" "}
            <Link href={guidesPath} style={linkStyle}>
              Port of Charleston importer guides
            </Link>{" "}
            cover the related terminal and warehouse topics.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "80px 0 40px" }}>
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
            Come see the facility — or just call us.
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
            We&rsquo;re happy to walk you through the operation. Drop by
            during business hours or give us a ring.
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
            <Link
              href="/quote"
              className="cta-primary"
              style={buttonPrimary}
            >
              Start a quote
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
