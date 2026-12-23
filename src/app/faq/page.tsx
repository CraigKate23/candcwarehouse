import type { Metadata } from "next";
import Link from "next/link";
import {
  business,
  buttonPrimary,
  buttonSecondary,
  colors,
  container,
  crossDockGuidePath,
  deconsolidationGuidePath,
  eyebrow,
  fbaGuidePath,
  fonts,
  goGuidePath,
  hanahanLocation,
  ladsonLocation,
  terminalsGuidePath,
  threePlGuidePath,
  threePlPath,
  transloadGuidePath,
  transloadServicePath,
} from "../components/styles";
import { JsonLd, faqJsonLd } from "../components/service-blocks";

const PATH = "/faq";
const TITLE = "Warehouse FAQ | Bonded, GO & Charleston Port | C&C";
// 143 characters. Bonded, General Order, FBA prep, cross docking,
// transloading, 3PL, Ladson & Hanahan, and the Port of Charleston.
const DESCRIPTION =
  "Bonded storage, General Order, FBA prep, cross docking, transloading, and 3PL FAQ for C&C in Ladson & Hanahan, SC, near the Port of Charleston.";

const FAQ: { q: string; a: string }[] = [
  {
    q: "Where is C&C Warehouse?",
    a: "Two facilities. The primary building is 137 Acres Drive, Ladson, SC 29456 (60,000 sq ft). The second is 1014 Northpointe Industrial Blvd, Hanahan, SC 29410 (30,000 sq ft). Together that is 90,000+ sq ft, with 3,000+ racked pallet positions. Both are in the Charleston metro, within drayage range of Wando Welch, North Charleston Terminal, and Hugh K. Leatherman.",
  },
  {
    q: "What kind of warehouse is this?",
    a: "A family-run warehouse opened in 1998. C&C is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility. The phone number is (843) 818-2332. The email is information@candcwarehouse.com.",
  },
  {
    q: "What is Class 3 bonded storage?",
    a: "Bonded storage lets imported cargo wait on bond so duty is not paid until the goods are entered for consumption. It is voluntary: the importer or broker elects it. Under the standard CBP rule, cargo can remain in a bonded warehouse for up to five years from importation. Partial withdrawals are allowed. C&C handles the bonded paperwork with the receipt.",
  },
  {
    q: "What is General Order, and how is it different from bonded storage?",
    a: "General Order is involuntary. When freight sits unclaimed at the port past the 15-day window, CBP can move it to a GO warehouse. Release generally means a Customs entry, duties and related charges paid, and the warehouse charges on that shipment settled. Unclaimed freight can be sold at public auction; the clock people plan around is six months from importation, and at-risk cargo can move sooner when CBP directs it. We do not publish GO fees — they are quoted from the shipment documents. Bonded storage is the voluntary alternative, used before freight ever becomes unclaimed.",
  },
  {
    q: "Which services do you actually perform?",
    a: "Ten. US Customs bonded storage, General Order storage, container devanning with a piece-count audit, overweight container reworking, drayage from Wando Welch, NCT, and Leatherman, cross-dock (transload), deconsolidation, WMS-tracked inventory, pick and pack, and Amazon FBA prep. The services page is the index. Each one has its own page.",
  },
  {
    q: "How close are the buildings to the port terminals?",
    a: "Published drive distances: from Ladson, Wando Welch is about 24 miles, North Charleston Terminal about 14, and Hugh K. Leatherman about 14. From Hanahan, Wando Welch is about 16 miles, NCT about 7, and Leatherman about 6. Inland Port Greer is about 199 miles from Ladson and about 201 from Hanahan.",
  },
  {
    q: "Do you devan containers and rework overweight loads?",
    a: "Yes. Devanning is a hand unload with a piece count against the bill of lading, photographed exceptions, and a tally. The services page states peak throughput of 30 containers a day, scaled by container type and product mix. Overweight ocean containers are split, re-palletized, and redistributed onto legal-weight outbound loads, with weight tickets and bills of lading for the driver.",
  },
  {
    q: "How do I reach someone or request a quote?",
    a: "Call (843) 818-2332, email information@candcwarehouse.com, or use the quote form. Hours published on the site are Monday through Friday, 8:00 a.m. to 4:30 p.m. The customer portal for inventory is portal.candcwarehouse.com.",
  },
  {
    q: "Do you offer Amazon FBA prep in Charleston, SC?",
    a: "Yes. Amazon FBA prep in Charleston, SC covers inspection, FNSKU labeling, polybagging with suffocation warnings, bubble wrap, and bundling. Inbound can be a container from the Port of Charleston, LTL from a supplier, or parcel. The container path is devan and prep in one facility in Ladson or Hanahan. Forwarding is carton or pallet, labeled and tendered on Amazon partnered-carrier rates. As of January 1, 2026, Amazon no longer labels, bags, or preps inventory at its US fulfillment centers. A rate is not printed on the service page or the Port of Charleston to Amazon FBA guide.",
  },
  {
    q: "What is cross docking in Charleston, SC near the Port of Charleston?",
    a: "Cross docking in Charleston, SC near the Port of Charleston is freight in on one dock, sorted, and tendered back out on another dock without being put away into rack storage. It runs at the Ladson and Hanahan buildings. Drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman is the inbound leg. Same-day when the inbound and outbound windows align. When the outbound carrier does not pull until the following day, the freight is staged on the floor, not in the rack. Transloading is the port-direct version of this cross-dock.",
  },
  {
    q: "What is transloading near the Port of Charleston, SC?",
    a: "Transloading near the Port of Charleston, SC is the port-direct devan and cross-dock. The ocean container comes off the chassis at the warehouse dock, the freight is unloaded there, and it goes straight to outbound staging. There is no put-away, no rack pull, and no second touch. It runs at both buildings in Ladson and Hanahan. The inbound leg is drayage from Wando Welch, North Charleston Terminal, and Hugh K. Leatherman. The cargo touches the floor, and it does not dwell.",
  },
  {
    q: "What is container deconsolidation in Charleston, SC?",
    a: "Container deconsolidation in Charleston, SC breaks one inbound container or trailer into multiple outbound shipments — by customer, by store, or by region. The split is done on the warehouse floor in Ladson and Hanahan, near the Port of Charleston. Floor-loaded freight is devanned and piece-counted first, then sorted to destination. Palletized freight is broken down only as far as the manifest requires. Each destination leaves on its own house BOL, as LTL or truckload.",
  },
  {
    q: "What is a 3PL warehouse in Charleston, SC?",
    a: "C&C Warehouse is a 3PL warehouse in Charleston, SC — a third-party logistics warehouse near the Port of Charleston, family-run since 1998. It is a CBP Class 3 bonded warehouse — an importer's private bonded warehouse — and a CBP-designated General Order facility in Ladson and Hanahan. The listed work includes bonded storage, General Order storage, devanning, overweight reworking, drayage, cross-dock, deconsolidation, WMS-tracked inventory, pick and pack, and Amazon FBA prep. Both buildings sit within 25 miles of Wando Welch, North Charleston Terminal, and Hugh K. Leatherman.",
  },
];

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
        alt: "C&C Warehouse — frequently asked questions about bonded and General Order warehousing near Charleston",
      },
    ],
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
      item: "https://www.candcwarehouse.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "FAQ",
      item: "https://www.candcwarehouse.com/faq",
    },
  ],
};

const GO_QUESTION =
  "What is General Order, and how is it different from bonded storage?";

const SERVICES_QUESTION = "Which services do you actually perform?";

const FBA_QUESTION = "Do you offer Amazon FBA prep in Charleston, SC?";

const CROSS_DOCK_QUESTION =
  "What is cross docking in Charleston, SC near the Port of Charleston?";

const TRANSLOAD_QUESTION =
  "What is transloading near the Port of Charleston, SC?";

const DECON_QUESTION = "What is container deconsolidation in Charleston, SC?";

const THREE_PL_QUESTION = "What is a 3PL warehouse in Charleston, SC?";

const LINKS: { href: string; label: string }[] = [
  { href: "/services/bonded-storage", label: "Bonded storage" },
  { href: "/services/general-order", label: "General Order" },
  { href: "/services/devanning", label: "Devanning" },
  { href: "/services/overweight-reworking", label: "Overweight reworking" },
  { href: "/services/drayage", label: "Drayage" },
  { href: "/services/cross-dock", label: "Cross docking in Charleston, SC" },
  { href: crossDockGuidePath, label: "Cross docking, Port of Charleston" },
  {
    href: transloadServicePath,
    label: "Transloading warehouse near the Port of Charleston, SC",
  },
  { href: "/services/deconsolidation", label: "Container deconsolidation Charleston" },
  {
    href: deconsolidationGuidePath,
    label: "Container deconsolidation, Port of Charleston",
  },
  { href: "/services/wms", label: "WMS inventory" },
  { href: "/services/pick-pack", label: "Pick and pack" },
  { href: "/services/fba-prep", label: "Amazon FBA prep in Charleston, SC" },
  { href: "/facility", label: "Facility" },
  {
    href: threePlPath,
    label: "Third-party logistics warehouse in Charleston, SC",
  },
  { href: threePlGuidePath, label: "Choosing a 3PL warehouse in Charleston, SC" },
  { href: terminalsGuidePath, label: "Port of Charleston terminals" },
  { href: fbaGuidePath, label: "Port of Charleston to Amazon FBA" },
  { href: goGuidePath, label: "General Order cargo, Port of Charleston" },
  { href: transloadGuidePath, label: "Transloading, Port of Charleston" },
  { href: ladsonLocation.path, label: ladsonLocation.query },
  { href: hanahanLocation.path, label: hanahanLocation.query },
  { href: "/contact", label: "Contact" },
];

const answerLinkStyle = {
  color: colors.accent,
  textDecoration: "underline",
} as const;

export default function FaqPage() {
  return (
    <>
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
          <div style={eyebrow}>FAQ</div>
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
            Bonded &amp; General Order Warehouse FAQ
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
            Bonded storage, General Order, and Port of Charleston warehouse
            services in Charleston, Ladson, and Hanahan.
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
            Short answers from what this site already states. These cover
            bonded storage, General Order, and Port of Charleston warehouse
            services, including Amazon FBA prep, cross docking, transloading,
            container deconsolidation, and 3PL warehousing. Square footage,
            terminal miles, and the service list match the facility and
            services pages. Fees that are not printed there are not printed
            here either. The buildings are the{" "}
            <Link
              href={ladsonLocation.path}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              {ladsonLocation.query}
            </Link>{" "}
            and the{" "}
            <Link
              href={hanahanLocation.path}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              {hanahanLocation.query}
            </Link>
            . Per-building terminal miles are also on the{" "}
            <Link
              href={terminalsGuidePath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              Port of Charleston terminals
            </Link>{" "}
            guide. The ten services, run as one operation near those
            terminals, are the{" "}
            <Link
              href={threePlPath}
              style={{ color: colors.accent, textDecoration: "underline" }}
            >
              third-party logistics warehouse in Charleston, SC
            </Link>
            .
          </p>
        </div>
      </section>

      <section style={{ padding: "56px 0 24px" }}>
        <div style={container}>
          <div style={{ display: "grid", gap: 14, maxWidth: 880 }}>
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
                  {f.a}
                  {f.q === GO_QUESTION ? (
                    <>
                      {" "}
                      A plain-language walkthrough is the{" "}
                      <Link
                        href={goGuidePath}
                        style={{
                          color: colors.accent,
                          textDecoration: "underline",
                        }}
                      >
                        General Order cargo guide
                      </Link>
                      .
                    </>
                  ) : null}
                  {f.q === SERVICES_QUESTION ? (
                    <>
                      {" "}
                      The port-direct version of cross-dock is the{" "}
                      <Link
                        href={transloadServicePath}
                        style={{
                          color: colors.accent,
                          textDecoration: "underline",
                        }}
                      >
                        transloading warehouse near the Port of Charleston, SC
                      </Link>
                      .
                    </>
                  ) : null}
                  {f.q === FBA_QUESTION ? (
                    <>
                      {" "}
                      The service page is{" "}
                      <Link href="/services/fba-prep" style={answerLinkStyle}>
                        Amazon FBA prep in Charleston, SC
                      </Link>
                      . The longer walkthrough is the{" "}
                      <Link href={fbaGuidePath} style={answerLinkStyle}>
                        Port of Charleston to Amazon FBA
                      </Link>{" "}
                      guide.
                    </>
                  ) : null}
                  {f.q === CROSS_DOCK_QUESTION ? (
                    <>
                      {" "}
                      The service page is{" "}
                      <Link href="/services/cross-dock" style={answerLinkStyle}>
                        cross docking in Charleston, SC
                      </Link>
                      . The importer guide is{" "}
                      <Link href={crossDockGuidePath} style={answerLinkStyle}>
                        cross docking at the Port of Charleston
                      </Link>
                      .
                    </>
                  ) : null}
                  {f.q === TRANSLOAD_QUESTION ? (
                    <>
                      {" "}
                      The service page is the{" "}
                      <Link href={transloadServicePath} style={answerLinkStyle}>
                        transloading warehouse near the Port of Charleston, SC
                      </Link>
                      . The walkthrough is the{" "}
                      <Link href={transloadGuidePath} style={answerLinkStyle}>
                        transloading Charleston
                      </Link>{" "}
                      guide.
                    </>
                  ) : null}
                  {f.q === DECON_QUESTION ? (
                    <>
                      {" "}
                      The service page is{" "}
                      <Link
                        href="/services/deconsolidation"
                        style={answerLinkStyle}
                      >
                        container deconsolidation in Charleston, SC
                      </Link>
                      . The importer guide is{" "}
                      <Link
                        href={deconsolidationGuidePath}
                        style={answerLinkStyle}
                      >
                        container deconsolidation at the Port of Charleston
                      </Link>
                      .
                    </>
                  ) : null}
                  {f.q === THREE_PL_QUESTION ? (
                    <>
                      {" "}
                      The warehouse page is the{" "}
                      <Link href={threePlPath} style={answerLinkStyle}>
                        3PL warehouse in Charleston, SC
                      </Link>
                      . The checklist is the{" "}
                      <Link href={threePlGuidePath} style={answerLinkStyle}>
                        choosing a 3PL warehouse in Charleston, SC
                      </Link>{" "}
                      guide.
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>

          <h2
            style={{
              fontFamily: fonts.heading,
              fontSize: 26,
              fontWeight: 700,
              marginTop: 48,
            }}
          >
            Read the full page
          </h2>
          <ul
            style={{
              marginTop: 16,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 8,
              maxWidth: 880,
            }}
          >
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  style={{
                    fontFamily: fonts.body,
                    fontSize: 15,
                    color: colors.accentDeep,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {l.label} →
                </Link>
              </li>
            ))}
          </ul>

          <div
            style={{
              display: "flex",
              gap: 12,
              marginTop: 36,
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
