import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, faqJsonLd } from "../../components/service-blocks";
import { locationPageJsonLd } from "../../components/structured-data";
import {
  business,
  businessHours,
  buttonPrimary,
  buttonSecondary,
  colors,
  container,
  eyebrow,
  fonts,
  hanahanLocation,
  ladsonLocation,
  ladsonOperatingLine,
  locationsPath,
  serviceLinks,
  terminalsGuidePath,
  threePlPath,
  warehouseSpaceGuidePath,
} from "../../components/styles";

const PATH = ladsonLocation.path;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

// 49 characters. The query stays first, then services for businesses,
// so the result is an operating warehouse rather than a lease listing.
const TITLE = "Ladson SC Warehouse Services for Businesses | C&C";
// 139 characters. Street, square footage, Class 3, and GO are the
// Ladson facts already on this page. No new distance is added here.
const DESCRIPTION = `${ladsonLocation.query} services for businesses in ${ladsonLocation.city}, ${ladsonLocation.state}. ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}. CBP Class 3 bonded and GO, not space for lease.`;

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
        alt: `C&C Warehouse primary facility at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state}`,
      },
    ],
  },
};

const [wando, nct, leatherman, greer] = ladsonLocation.drives;

const FAQ: { q: string; a: string }[] = [
  {
    q: "What warehouse services does C&C offer businesses in Ladson, SC?",
    a: `Warehouse services for businesses in ${ladsonLocation.city}, ${ladsonLocation.state} run from the ${ladsonLocation.sqft} sq ft primary building at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. This is an operating warehouse, not space for lease. Services at this address are the ten already listed on the site: ${serviceLinks.map((s) => s.label).join(", ")}. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. The company has been family-run since ${business.foundedYear}.`,
  },
  {
    q: "How far is the Ladson SC warehouse from the Port of Charleston?",
    a: `Published drive distances from ${ladsonLocation.street}: ${nct.name} is ${nct.about} on ${nct.road}, ${leatherman.name} is ${leatherman.about} on ${leatherman.road}, and ${wando.name} is ${wando.about} on ${wando.road}. ${greer.name} is ${greer.about} on ${greer.road}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals. The ${hanahanLocation.query} is closer to the port terminals — the shortest drayage runs in our network.`,
  },
  {
    q: "Does C&C offer 3PL warehousing in Ladson, SC?",
    a: `${business.name} is a third-party logistics (3PL) warehouse near the Port of Charleston. The primary building is ${ladsonLocation.sqft} sq ft at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. It is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. The company has been family-run since ${business.foundedYear}. Services at this address are the ten already listed on the site: ${serviceLinks.map((s) => s.label).join(", ")}.`,
  },
  {
    q: "Is the Ladson SC warehouse space for lease?",
    a: `No. ${ladsonOperatingLine}`,
  },
  {
    q: "What does C&C do in Ladson?",
    a: `${business.name} operates the ${ladsonLocation.sqft} sq ft primary building at ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal} as a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. The company has been family-run since ${business.foundedYear}. Services at this address: ${serviceLinks.map((s) => s.label).join(", ")}. Those are the services already listed on the site. Customer inventory is on ${business.portalHost}. Hanahan is the other building when a load is handled there; the phone number is the same.`,
  },
  {
    q: "How far is the Ladson SC warehouse from Wando Welch, NCT, and Leatherman?",
    a: `Published drive distances from this address: ${wando.name} is ${wando.about}, ${nct.name} is ${nct.about}, and ${leatherman.name} is ${leatherman.about}. ${greer.name} is ${greer.about}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`,
  },
  {
    q: "Where is the Ladson SC warehouse?",
    a: `Looking for a warehouse in Ladson, SC: the primary ${business.name} building is ${ladsonLocation.street}, ${ladsonLocation.city}, ${ladsonLocation.state} ${ladsonLocation.postal}. The building is ${ladsonLocation.sqft} sq ft. The ${hanahanLocation.query} is a separate address.`,
  },
  {
    q: "Is there a bonded warehouse in Ladson, SC?",
    a: `Yes. This Ladson building is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. ${business.name} has been family-run since ${business.foundedYear}.`,
  },
  {
    q: "What are the hours and phone number?",
    a: `${businessHours.display} Call ${business.phoneDisplay} or email ${business.email}. Quotes use the same quote page as the rest of the site.`,
  },
];

const pageJsonLd = locationPageJsonLd(SITE_URL, "ladson", {
  name: TITLE,
  description: DESCRIPTION,
});

const linkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

export default function LadsonLocationPage() {
  return (
    <>
      <JsonLd id="location-jsonld" data={pageJsonLd} />
      <JsonLd id="faq-jsonld" data={faqJsonLd(FAQ)} />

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
              href={locationsPath}
              style={{ color: colors.steel, textDecoration: "none" }}
            >
              Locations
            </Link>
            <span style={{ margin: "0 10px", color: colors.line }}>/</span>
            <span style={{ color: colors.accent }}>{ladsonLocation.query}</span>
          </nav>

          <div style={eyebrow}>
            {ladsonLocation.city}, {ladsonLocation.state} · Primary building
          </div>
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
            {ladsonLocation.heading}
          </h1>
          <h2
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
            Warehouse services for businesses in {ladsonLocation.city},{" "}
            {ladsonLocation.state} — {ladsonLocation.sqft} sq ft at{" "}
            {ladsonLocation.street}.
          </h2>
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
            {ladsonOperatingLine}
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            Importers use this floor for the services already listed on the
            site, including{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order storage
            </Link>
            ,{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            ,{" "}
            <Link href="/services/devanning" style={linkStyle}>
              devanning
            </Link>
            ,{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            ,{" "}
            <Link href="/services/overweight-reworking" style={linkStyle}>
              overweight container reworking
            </Link>
            ,{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep
            </Link>
            ,{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              pick and pack
            </Link>
            , and{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>
            , plus the rest of the ten below. The same floor also runs{" "}
            <Link href="/services/transloading" style={linkStyle}>
              transloading near the Port of Charleston, SC
            </Link>
            .
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            If you are comparing a lease with an operating warehouse, the
            guide to{" "}
            <Link href={warehouseSpaceGuidePath} style={linkStyle}>
              warehouse space in Ladson and Hanahan
            </Link>{" "}
            covers leasing versus a 3PL near the Port of Charleston.
          </p>
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 18,
              lineHeight: 1.65,
              color: colors.steel,
              marginTop: 14,
              maxWidth: 760,
            }}
          >
            The company has been family-run since {business.foundedYear}, and
            the team carries {business.teamExperienceYears}+ years of combined
            warehouse experience. From this address, {nct.name} is {nct.about}{" "}
            and {leatherman.name} is {leatherman.about}, both on {nct.road}.{" "}
            {wando.name} is {wando.about} on {wando.road}. {greer.name} is{" "}
            {greer.about} on {greer.road}. The{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            is a separate building. The two-building overview lives on the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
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

      <section style={{ padding: "48px 0 8px" }}>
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
            Primary building within 25 miles of the Port of Charleston
            terminals.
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
            The {ladsonLocation.query} at {ladsonLocation.street},{" "}
            {ladsonLocation.city}, {ladsonLocation.state}{" "}
            {ladsonLocation.postal} is the {ladsonLocation.sqft} sq ft primary
            building. Published drive distances from this address: {nct.name}{" "}
            is {nct.about} on {nct.road}, {leatherman.name} is{" "}
            {leatherman.about} on {leatherman.road}, and {wando.name} is{" "}
            {wando.about} on {wando.road}. {greer.name} is {greer.about} on{" "}
            {greer.road}. Both facilities sit within 25 miles of all three SC
            Ports Authority ocean terminals. The{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            is closer to the port terminals — the shortest drayage runs in our
            network. Both addresses are on the{" "}
            <Link href={locationsPath} style={linkStyle}>
              locations
            </Link>{" "}
            page.
          </p>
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
            Those terminal runs are the inbound for warehousing and 3PL on
            this floor.{" "}
            <Link href="/services/drayage" style={linkStyle}>
              Drayage
            </Link>{" "}
            from {nct.name}, {leatherman.name}, and {wando.name} is the inbound
            leg for the{" "}
            <Link href="/services/transloading" style={linkStyle}>
              transloading warehouse near the Port of Charleston
            </Link>{" "}
            and for{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            .{" "}
            <Link href="/services/devanning" style={linkStyle}>
              Devanning
            </Link>{" "}
            is the unload after that dray. When one inbound ocean container
            has to become several outbound shipments, that split is{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              deconsolidation
            </Link>
            . Imported cargo held on bond is{" "}
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            . Unclaimed freight is{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order
            </Link>{" "}
            storage at this CBP-designated facility.{" "}
            <Link href="/services/overweight-reworking" style={linkStyle}>
              Overweight reworking
            </Link>{" "}
            is handled at this dock.             Amazon-bound freight can use{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep in Charleston, SC
            </Link>
            , already listed for this address. Orders to customers or DCs
            can leave as{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              pick and pack
            </Link>
            . The same services, run as one
            operation, are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              third-party logistics warehouse in Charleston, SC
            </Link>
            . Miles for both buildings are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              Port of Charleston terminals
            </Link>{" "}
            guide.
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0 16px" }}>
        <div
          className="hero-grid"
          style={{
            ...container,
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 28,
            alignItems: "start",
          }}
        >
          <Image
            src={ladsonLocation.image}
            alt={ladsonLocation.imageAlt}
            width={1500}
            height={746}
            priority
            unoptimized
            style={{
              width: "100%",
              height: "auto",
              borderRadius: 16,
              border: `1px solid ${colors.line}`,
            }}
          />
          <address
            style={{
              background: colors.paper,
              border: `1px solid ${colors.line}`,
              borderRadius: 16,
              padding: 28,
              fontStyle: "normal",
            }}
          >
            <div style={eyebrow}>Visit</div>
            <h2
              style={{
                fontFamily: fonts.heading,
                fontSize: 26,
                fontWeight: 700,
                marginTop: 10,
              }}
            >
              {ladsonLocation.street}
            </h2>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 17,
                lineHeight: 1.55,
                color: colors.steel,
                marginTop: 6,
              }}
            >
              {ladsonLocation.city}, {ladsonLocation.state}{" "}
              {ladsonLocation.postal}
            </p>
            <p
              style={{
                fontFamily: fonts.body,
                fontSize: 14,
                color: colors.steel,
                marginTop: 8,
              }}
            >
              {business.legalName}
            </p>
            <dl
              style={{
                marginTop: 22,
                display: "grid",
                gap: 14,
                marginBlockEnd: 0,
              }}
            >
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
                  Phone
                </dt>
                <dd style={{ margin: "4px 0 0" }}>
                  <a
                    href={`tel:${business.phone}`}
                    style={{
                      fontFamily: fonts.heading,
                      fontSize: 20,
                      fontWeight: 700,
                      color: colors.ink,
                    }}
                  >
                    {business.phoneDisplay}
                  </a>
                </dd>
              </div>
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
                  Email
                </dt>
                <dd style={{ margin: "4px 0 0" }}>
                  <a href={`mailto:${business.email}`} style={linkStyle}>
                    {business.email}
                  </a>
                </dd>
              </div>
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
                  Hours
                </dt>
                <dd
                  style={{
                    margin: "4px 0 0",
                    fontFamily: fonts.body,
                    fontSize: 16,
                    color: colors.ink,
                  }}
                >
                  {businessHours.display}
                </dd>
              </div>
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
                  Inventory
                </dt>
                <dd style={{ margin: "4px 0 0" }}>
                  <a href={business.portalUrl} style={linkStyle}>
                    {business.portalHost}
                  </a>
                </dd>
              </div>
            </dl>
          </address>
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
            <Fact label="Size" value={`${ladsonLocation.sqft} sq ft`} />
            <Fact label="Bond" value="CBP Class 3" />
            <Fact label="General Order" value="CBP-designated" />
            <Fact label="Family-run since" value={`${business.foundedYear}`} />
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0" }}>
        <div style={container}>
          <div style={eyebrow}>Services at this address</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            The same ten services, booked at the Ladson, SC warehouse.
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
            These are the services already listed on the site. Ladson is the
            primary building for that work. If a shipment is handled at the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            instead, the list and the phone number do not change.
            Racked pallet positions are published as 3,000+ across both
            buildings, not as a Ladson-only count — see the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            for that combined figure. The same services, run as one operation,
            are the{" "}
            <Link href={threePlPath} style={linkStyle}>
              third-party logistics warehouse in Charleston, SC
            </Link>
            . Fees are not listed here. Ask on the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>{" "}
            or by phone. Ocean containers on this floor go through{" "}
            <Link href="/services/devanning" style={linkStyle}>
              container devanning in Charleston
            </Link>
            : a piece-count audit and a signed tally, including a devan
            under bond on the bonded floor.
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
            {serviceLinks.map((service, i) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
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
                  <span
                    style={{
                      fontFamily: fonts.mono,
                      fontSize: 12,
                      color: colors.accent,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {service.label}
                </Link>
              </li>
            ))}
          </ul>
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
          <div style={eyebrow}>From this building</div>
          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: "clamp(26px, 3vw, 34px)",
              fontWeight: 700,
              marginTop: 10,
              maxWidth: 720,
            }}
          >
            Published drive distances from the {ladsonLocation.query}.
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
            These miles are the Ladson figures already published on the site.
            {` ${wando.name} is ${wando.about} on ${wando.road}. ${nct.name} is ${nct.about} on ${nct.road}. ${leatherman.name} is ${leatherman.about} on ${leatherman.road}. ${greer.name} is ${greer.about} on ${greer.road}.`}{" "}
            Hanahan&rsquo;s shorter terminal runs are a different set of
            numbers on the{" "}
            <Link href={hanahanLocation.path} style={linkStyle}>
              {hanahanLocation.query}
            </Link>{" "}
            page. Both buildings are still listed on the{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>
            . Drayage from these terminals is the{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage service
            </Link>
            . Freight that should not dwell can move through{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>{" "}
            on this floor. When one inbound ocean container has to become
            several outbound shipments, that split is{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              container deconsolidation Charleston
            </Link>
            . Both buildings&rsquo; miles, side by side, are on the{" "}
            <Link href={terminalsGuidePath} style={linkStyle}>
              Port of Charleston terminals
            </Link>{" "}
            guide.
          </p>
          <dl
            style={{
              marginTop: 28,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 14,
              marginBlockEnd: 0,
            }}
          >
            {ladsonLocation.drives.map((drive) => (
              <div
                key={drive.label}
                style={{
                  background: colors.paper,
                  border: `1px solid ${colors.line}`,
                  borderRadius: 12,
                  padding: 18,
                }}
              >
                <dt
                  style={{
                    fontFamily: fonts.heading,
                    fontSize: 16,
                    fontWeight: 600,
                    color: colors.ink,
                  }}
                >
                  {drive.name}
                </dt>
                <dd
                  style={{
                    margin: "8px 0 0",
                    fontFamily: fonts.body,
                    fontSize: 15,
                    lineHeight: 1.5,
                    color: colors.steel,
                  }}
                >
                  {drive.about}
                  <br />
                  {drive.road}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section style={{ padding: "56px 0 24px" }}>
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
            Questions about the {ladsonLocation.query}.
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
          <p
            style={{
              fontFamily: fonts.body,
              fontSize: 15,
              lineHeight: 1.6,
              color: colors.steel,
              marginTop: 22,
              maxWidth: 720,
            }}
          >
            More answers are on the{" "}
            <Link href="/faq" style={linkStyle}>
              FAQ
            </Link>
            . The company story is on{" "}
            <Link href="/about" style={linkStyle}>
              About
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
            Send the Ladson building a load.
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
            Use the quote form or call {business.phoneDisplay}. Hours are{" "}
            {businessHours.display}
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
