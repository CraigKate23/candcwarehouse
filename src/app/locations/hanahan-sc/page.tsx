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
  hanahanOperatingLine,
  ladsonLocation,
  locationsPath,
  serviceLinks,
  terminalsGuidePath,
  threePlPath,
  warehouseSpaceGuidePath,
} from "../../components/styles";

const PATH = hanahanLocation.path;
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.candcwarehouse.com";

const [wando, nct, leatherman, greer] = hanahanLocation.drives;

// 50 characters. The query stays first, then services for businesses,
// so the result is an operating warehouse rather than a lease listing.
const TITLE = "Hanahan SC Warehouse Services for Businesses | C&C";
// 158 characters. Street, square footage, Class 3, and GO are the
// Hanahan facts already on this page. No new distance is added here.
const DESCRIPTION = `${hanahanLocation.query} services for businesses in ${hanahanLocation.city}, ${hanahanLocation.state}. ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}. CBP Class 3 bonded and GO, not space for lease.`;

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
        alt: `C&C Warehouse secondary facility at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state}`,
      },
    ],
  },
};

const FAQ: { q: string; a: string }[] = [
  {
    q: "What warehouse services does C&C offer businesses in Hanahan, SC?",
    a: `Warehouse services for businesses in ${hanahanLocation.city}, ${hanahanLocation.state} run from the ${hanahanLocation.sqft} sq ft building at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. This is an operating warehouse, not space for lease. Services at this address are the ten already listed on the site: ${serviceLinks.map((s) => s.label).join(", ")}. Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. The company has been family-run since ${business.foundedYear}.`,
  },
  {
    q: "How far is the Hanahan SC warehouse from the Port of Charleston?",
    a: `This building is the closest of our two buildings to the Port of Charleston terminals. Published drive distances from ${hanahanLocation.street}: ${leatherman.name} is ${leatherman.distance}, ${nct.name} is ${nct.distance}, ${wando.name} is ${wando.distance}, and ${greer.name} is ${greer.distance}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`,
  },
  {
    q: "Does C&C offer 3PL warehousing in Hanahan, SC?",
    a: `${business.name} is a third-party logistics (3PL) warehouse near the Port of Charleston. The secondary building is ${hanahanLocation.sqft} sq ft at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}, closer to the port terminals — the shortest drayage runs in our network. The company has been family-run since ${business.foundedYear}. Services at this address are the ten already listed on the site: ${serviceLinks.map((s) => s.label).join(", ")}.`,
  },
  {
    q: "Is the Hanahan SC warehouse space for lease?",
    a: `No. ${hanahanOperatingLine}`,
  },
  {
    q: "What does C&C do in Hanahan?",
    a: `${business.name} operates the ${hanahanLocation.sqft} sq ft secondary building at ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}, closer to the port terminals. The company has been family-run since ${business.foundedYear}. Services at this address: ${serviceLinks.map((s) => s.label).join(", ")}. Those are the services already listed on the site. If a load is handled in Hanahan instead of Ladson, the list and the phone number do not change.`,
  },
  {
    q: "How far is the Hanahan SC warehouse from Wando Welch, NCT, and Leatherman?",
    a: `Published drive distances from this address: ${wando.name} is ${wando.about}, ${nct.name} is ${nct.about}, and ${leatherman.name} is ${leatherman.about}. ${greer.name} is ${greer.about}. Both facilities sit within 25 miles of all three SC Ports Authority ocean terminals.`,
  },
  {
    q: "Where is the Hanahan SC warehouse?",
    a: `Looking for a warehouse in Hanahan, SC: the secondary ${business.name} building is ${hanahanLocation.street}, ${hanahanLocation.city}, ${hanahanLocation.state} ${hanahanLocation.postal}. The building is ${hanahanLocation.sqft} sq ft. The ${ladsonLocation.query}, at ${ladsonLocation.street}, is the primary address.`,
  },
  {
    q: "Is there a bonded warehouse in Hanahan, SC?",
    a: `Both facilities are US Customs Bonded. ${business.name} is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in ${ladsonLocation.city} and ${hanahanLocation.city}. The company has been family-run since ${business.foundedYear}.`,
  },
  {
    q: "What are the hours and phone number?",
    a: `${businessHours.display} Call ${business.phoneDisplay} or email ${business.email}. Quotes use the same quote page as the rest of the site.`,
  },
];

const pageJsonLd = locationPageJsonLd(SITE_URL, "hanahan", {
  name: TITLE,
  description: DESCRIPTION,
});

const linkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

export default function HanahanLocationPage() {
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
            <span style={{ color: colors.accent }}>{hanahanLocation.query}</span>
          </nav>

          <div style={eyebrow}>
            {hanahanLocation.city}, {hanahanLocation.state} · Secondary building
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
            {hanahanLocation.heading}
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
            Warehouse services for businesses in {hanahanLocation.city},{" "}
            {hanahanLocation.state} — {hanahanLocation.sqft} sq ft at{" "}
            {hanahanLocation.street}.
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
            {hanahanOperatingLine}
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
            <Link href="/services/bonded-storage" style={linkStyle}>
              bonded storage
            </Link>
            ,{" "}
            <Link href="/services/general-order" style={linkStyle}>
              General Order storage
            </Link>
            ,{" "}
            <Link href="/services/devanning" style={linkStyle}>
              devanning
            </Link>
            ,{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage
            </Link>
            ,{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>
            ,{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep
            </Link>
            , and{" "}
            <Link href="/services/pick-pack" style={linkStyle}>
              pick and pack
            </Link>
            , plus the rest of the ten below.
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
            If you are comparing a lease with the {hanahanLocation.query}, this
            is an operating warehouse, not space for lease. The guide to{" "}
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
            The company has been family-run since {business.foundedYear}, with
            a team carrying {business.teamExperienceYears}+ years of combined
            warehouse experience. Together the buildings are 90,000+ sq ft.
            From this address, {leatherman.name} is {leatherman.about} —{" "}
            {leatherman.detail}. {nct.name} is {nct.about}, {nct.detail}.{" "}
            {wando.name} is {wando.about}, {wando.detail}. {greer.name} is{" "}
            {greer.about}, {greer.detail}. The primary building is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            . The two-building overview lives on the{" "}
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
            Closest of our two buildings to the Port of Charleston terminals.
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
            The {hanahanLocation.query} at {hanahanLocation.street},{" "}
            {hanahanLocation.city}, {hanahanLocation.state}{" "}
            {hanahanLocation.postal} is the {hanahanLocation.sqft} sq ft
            secondary building, the closest of our two buildings to the Port
            of Charleston terminals. Published drive distances from this
            address: {leatherman.name} is {leatherman.distance}, {nct.name} is{" "}
            {nct.distance}, and {wando.name} is {wando.distance}. {greer.name}{" "}
            is {greer.distance}. Both facilities sit within 25 miles of all
            three SC Ports Authority ocean terminals. The primary building is
            the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            . Both addresses are on the{" "}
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
            from {leatherman.name}, {nct.name}, and {wando.name} is the inbound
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
            can be handled here, with direct moves from those terminals.
            Amazon-bound freight can use{" "}
            <Link href="/services/fba-prep" style={linkStyle}>
              Amazon FBA prep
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
            src={hanahanLocation.image}
            alt={hanahanLocation.imageAlt}
            width={1500}
            height={994}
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
              {hanahanLocation.street}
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
              {hanahanLocation.city}, {hanahanLocation.state}{" "}
              {hanahanLocation.postal}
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
            <Fact label="Size" value={`${hanahanLocation.sqft} sq ft`} />
            <Fact label="Role" value={hanahanLocation.badge} />
            <Fact label="Bond" value="US Customs Bonded" />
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
            The same ten services, booked at the Hanahan, SC warehouse.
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
            These are the services already listed on the site — 3PL
            warehousing from this building. The{" "}
            <Link href="/facility" style={linkStyle}>
              facility page
            </Link>{" "}
            says inventory moves between both buildings as needed — same WMS,
            same crew, same phone number. Racked pallet positions are published
            as 3,000+ across both buildings, not as a Hanahan-only count. That
            operation is the{" "}
            <Link href={threePlPath} style={linkStyle}>
              third-party logistics warehouse in Charleston, SC
            </Link>
            . The primary building is the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>
            . Fees are not listed here. Ask on the{" "}
            <Link href="/quote" style={linkStyle}>
              quote form
            </Link>{" "}
            or by phone. When a load is handled at this building, the
            ocean-container unload is{" "}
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
            Published drive distances from the {hanahanLocation.query}.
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
            These miles are the Hanahan figures already published on the site.
            {` ${wando.name} is ${wando.about}, ${wando.detail}. ${nct.name} is ${nct.about}, ${nct.detail}. ${leatherman.name} is ${leatherman.about} — ${leatherman.detail}. ${greer.name} is ${greer.about}, ${greer.detail}.`}{" "}
            The facility page also states that both facilities sit within 25
            miles of all three SC Ports Authority ocean terminals. Ladson&rsquo;s
            terminal runs are a different set of numbers and stay on the{" "}
            <Link href={ladsonLocation.path} style={linkStyle}>
              {ladsonLocation.query}
            </Link>{" "}
            page. Drayage from these terminals is the{" "}
            <Link href="/services/drayage" style={linkStyle}>
              drayage service
            </Link>
            . Freight that should leave the same day can move through{" "}
            <Link href="/services/cross-dock" style={linkStyle}>
              cross docking in Charleston, SC
            </Link>{" "}
            at this building. A consolidated container split into separate
            outbound shipments is{" "}
            <Link href="/services/deconsolidation" style={linkStyle}>
              Port of Charleston deconsolidation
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
            {hanahanLocation.drives.map((drive) => (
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
                  {drive.detail}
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
            Questions about the {hanahanLocation.query}.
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
            Send the Hanahan building a load.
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
