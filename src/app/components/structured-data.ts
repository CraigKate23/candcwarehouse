import {
  business,
  businessHours,
  guides,
  guidesPath,
  hanahanLocation,
  hanahanOperatingLine,
  ladsonLocation,
  ladsonOperatingLine,
  locationsPath,
  serviceLinks,
  threePlPath,
  transloadServicePath,
} from "./styles";

export const areaServed = [
  { "@type": "City", name: "Charleston" },
  { "@type": "City", name: "North Charleston" },
  { "@type": "City", name: "Mount Pleasant" },
  { "@type": "City", name: "Ladson" },
  { "@type": "City", name: "Hanahan" },
  { "@type": "AdministrativeArea", name: "South Carolina" },
];

export function openingHoursSpecification() {
  return [
    {
      "@type": "OpeningHoursSpecification" as const,
      dayOfWeek: businessHours.dayOfWeek,
      opens: businessHours.opens,
      closes: businessHours.closes,
    },
  ];
}

export function postalAddress(loc: {
  street: string;
  city: string;
  state: string;
  postal: string;
}) {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: loc.street,
    addressLocality: loc.city,
    addressRegion: loc.state,
    postalCode: loc.postal,
    addressCountry: "US",
  };
}

export function geoCoordinates(geo: { latitude: number; longitude: number }) {
  return {
    "@type": "GeoCoordinates" as const,
    latitude: geo.latitude,
    longitude: geo.longitude,
  };
}

// Both buildings are locations of the same organization. Service pages
// and the root graph point at these @ids; do not rename them.
export function facilityRefs(siteUrl: string) {
  return [
    { "@id": `${siteUrl}/#facility-ladson` },
    { "@id": `${siteUrl}/#facility-hanahan` },
  ];
}

function organizationRef(siteUrl: string) {
  return { "@id": `${siteUrl}/#organization` };
}

function localBusinessRef(siteUrl: string) {
  return { "@id": `${siteUrl}/#localbusiness` };
}

function breadcrumbList(
  id: string,
  items: { name: string; item: string }[],
) {
  return {
    "@type": "BreadcrumbList" as const,
    "@id": id,
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };
}

function homeCrumb(siteUrl: string, pageUrl: string, name: string) {
  return [
    { name: "Home", item: siteUrl },
    { name, item: pageUrl },
  ];
}

// Service pages linked from /services, in that page's order. The ten
// `serviceLinks` labels are the names already used on the homepage and
// the service index. Transloading is linked from the cross-dock section,
// so it follows cross-dock. The Charleston 3PL page is linked from the
// intro. This does not add a service that page does not link.
function servicesListedOnHub() {
  const items: { label: string; href: string }[] = [...serviceLinks];
  const crossDockIndex = items.findIndex(
    (service) => service.href === "/services/cross-dock",
  );
  const transload = {
    label: "Container transloading",
    href: transloadServicePath,
  };
  if (crossDockIndex === -1) {
    items.push(transload);
  } else {
    items.splice(crossDockIndex + 1, 0, transload);
  }
  items.push({
    label: "3PL warehouse in Charleston",
    href: threePlPath,
  });
  return items;
}

// Ladson branch. @id matches the node the root layout has always emitted.
// url and mainEntityOfPage point at the dedicated Ladson page. Warehouse
// is the Place type for this building. branchOf and parentOrganization
// both point at the legal entity so the building is a location of the
// business, not a separate company.
export function ladsonBranchJsonLd(siteUrl: string) {
  const pageUrl = `${siteUrl}${ladsonLocation.path}`;
  return {
    "@type": ["LocalBusiness", "Place", "Warehouse"] as [
      "LocalBusiness",
      "Place",
      "Warehouse",
    ],
    "@id": `${siteUrl}/#facility-ladson`,
    name: `${business.name} — Ladson Facility`,
    legalName: business.legalName,
    description: ladsonOperatingLine,
    foundingDate: `${business.foundedYear}`,
    url: pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    telephone: business.phone,
    email: business.email,
    image: `${siteUrl}${ladsonLocation.image}`,
    priceRange: "$$",
    address: postalAddress(ladsonLocation),
    geo: geoCoordinates(ladsonLocation.geo),
    openingHoursSpecification: openingHoursSpecification(),
    branchOf: organizationRef(siteUrl),
    parentOrganization: organizationRef(siteUrl),
    areaServed,
  };
}

// Hanahan branch. @id matches the node the root layout has always emitted.
// url and mainEntityOfPage point at the dedicated Hanahan page. Warehouse
// is the Place type for this building. branchOf and parentOrganization
// both point at the legal entity so the building is a location of the
// business, not a separate company.
export function hanahanBranchJsonLd(siteUrl: string) {
  const pageUrl = `${siteUrl}${hanahanLocation.path}`;
  return {
    "@type": ["LocalBusiness", "Place", "Warehouse"] as [
      "LocalBusiness",
      "Place",
      "Warehouse",
    ],
    "@id": `${siteUrl}/#facility-hanahan`,
    name: `${business.name} — Hanahan Facility`,
    legalName: business.legalName,
    description: hanahanOperatingLine,
    foundingDate: `${business.foundedYear}`,
    url: pageUrl,
    mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
    telephone: business.phone,
    email: business.email,
    image: `${siteUrl}${hanahanLocation.image}`,
    priceRange: "$$",
    address: postalAddress(hanahanLocation),
    geo: geoCoordinates(hanahanLocation.geo),
    openingHoursSpecification: openingHoursSpecification(),
    branchOf: organizationRef(siteUrl),
    parentOrganization: organizationRef(siteUrl),
    areaServed,
  };
}

// Page graph for one location URL. The WebPage names that building as
// its main entity, and the breadcrumb matches the visible trail:
// Home, then Locations, then this page.
export function locationPageJsonLd(
  siteUrl: string,
  which: "ladson" | "hanahan",
  page: { name: string; description: string },
) {
  const location = which === "ladson" ? ladsonLocation : hanahanLocation;
  const branch =
    which === "ladson"
      ? ladsonBranchJsonLd(siteUrl)
      : hanahanBranchJsonLd(siteUrl);
  const pageUrl = `${siteUrl}${location.path}`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": branch["@id"] },
        mainEntity: { "@id": branch["@id"] },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}${location.image}`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: `${siteUrl}${locationsPath}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: location.query,
            item: pageUrl,
          },
        ],
      },
      branch,
    ],
  };
}

// Hub for both buildings. ItemList entries point at the facility @ids
// the root layout already emits, so this graph does not repeat those nodes.
export function locationsHubJsonLd(
  siteUrl: string,
  page: { name: string; description: string; listName: string },
) {
  const pageUrl = `${siteUrl}${locationsPath}`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listId = `${pageUrl}#locations`;
  const [ladsonRef, hanahanRef] = facilityRefs(siteUrl);
  const items = [
    { location: ladsonLocation, ref: ladsonRef },
    { location: hanahanLocation, ref: hanahanRef },
  ];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: items.map((item) => item.ref),
        mainEntity: { "@id": listId },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: page.listName,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.location.query,
          item: item.ref,
        })),
      },
    ],
  };
}

// Hub for the importer guides. ItemList entries are the guide URLs from
// `guides`, so a guide added there is included here without a second list.
export function guidesHubJsonLd(
  siteUrl: string,
  page: { name: string; description: string; listName: string },
) {
  const pageUrl = `${siteUrl}${guidesPath}`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listId = `${pageUrl}#guides`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: organizationRef(siteUrl),
        mainEntity: { "@id": listId },
        breadcrumb: { "@id": breadcrumbId },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": listId,
        name: page.listName,
        numberOfItems: guides.length,
        itemListElement: guides.map((guide, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: guide.title,
          item: `${siteUrl}${guide.path}`,
        })),
      },
    ],
  };
}

// Keyword page for the Charleston 3PL query. WebPage, BreadcrumbList, and
// Service live in one graph. provider and about point at the LocalBusiness
// @id the root layout already emits. This graph does not repeat Organization
// or the two facility nodes.
export function threePlPageJsonLd(
  siteUrl: string,
  page: {
    name: string;
    description: string;
    crumb: string;
    serviceName: string;
  },
) {
  const pageUrl = `${siteUrl}${threePlPath}`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const serviceId = `${pageUrl}#service`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#localbusiness` },
        mainEntity: { "@id": serviceId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/og-default.jpg`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.crumb,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": serviceId,
        serviceType: "Third-Party Logistics Warehouse",
        name: page.serviceName,
        url: pageUrl,
        description: page.description,
        provider: { "@id": `${siteUrl}/#localbusiness` },
        areaServed,
        audience: {
          "@type": "BusinessAudience",
          name: "Importers shipping through the Port of Charleston",
        },
      },
    ],
  };
}

// Hub for the service pages linked from /services. CollectionPage is the
// WebPage type for a page whose main entity is a list. ItemList entries
// are those page URLs. This graph does not repeat the Service nodes those
// pages emit, or the Organization node from the root layout.
export function servicesHubJsonLd(
  siteUrl: string,
  page: { name: string; description: string; listName: string },
) {
  const pageUrl = `${siteUrl}/services`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const listId = `${pageUrl}#services`;
  const items = servicesListedOnHub();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["CollectionPage", "WebPage"] as ["CollectionPage", "WebPage"],
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: localBusinessRef(siteUrl),
        mainEntity: { "@id": listId },
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/og-default.jpg`,
        },
        inLanguage: "en-US",
      },
      breadcrumbList(breadcrumbId, homeCrumb(siteUrl, pageUrl, "Services")),
      {
        "@type": "ItemList",
        "@id": listId,
        name: page.listName,
        numberOfItems: items.length,
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: `${siteUrl}${item.href}`,
        })),
      },
    ],
  };
}

// The facility page describes both buildings. about points at the facility
// @ids the root layout already emits. This graph does not repeat those nodes.
export function facilityPageJsonLd(
  siteUrl: string,
  page: { name: string; description: string },
) {
  const pageUrl = `${siteUrl}/facility`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: facilityRefs(siteUrl),
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/og-default.jpg`,
        },
        inLanguage: "en-US",
      },
      breadcrumbList(breadcrumbId, homeCrumb(siteUrl, pageUrl, "Facility")),
    ],
  };
}

// About the legal entity. about and mainEntity point at the Organization
// @id the root layout already emits. This graph does not repeat that node.
export function aboutPageJsonLd(
  siteUrl: string,
  page: { name: string; description: string },
) {
  const pageUrl = `${siteUrl}/about`;
  const pageId = `${pageUrl}#webpage`;
  const breadcrumbId = `${pageUrl}#breadcrumb`;
  const organization = organizationRef(siteUrl);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": pageId,
        url: pageUrl,
        name: page.name,
        description: page.description,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: organization,
        mainEntity: organization,
        breadcrumb: { "@id": breadcrumbId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteUrl}/images/og-default.jpg`,
        },
        inLanguage: "en-US",
      },
      breadcrumbList(breadcrumbId, homeCrumb(siteUrl, pageUrl, "About")),
    ],
  };
}
