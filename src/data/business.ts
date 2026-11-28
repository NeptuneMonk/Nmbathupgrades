/**
 * Public business facts. Do not add a street address, ZIP code, or map pin.
 * The street address is a home and must never be published.
 * TODO(owner): hours — set `hours` if you want them public. Leave null to hide them.
 * TODO(owner): license — set `licenseNumber` only with the real number. Leave null to omit it.
 */
export const business = {
  name: "NM Bath Upgrades",
  legalName: "Neptune Monkey LLC",
  alternateName: "NM Construction",
  dbaLine: "NM Bath Upgrades is a DBA of Neptune Monkey LLC.",
  serviceAreaLead: "Aberdeen and the surrounding area",
  serviceAreaCoverage: "serving northeast South Dakota",
  serviceAreaStatewide:
    "We make special trips statewide for unique projects, by arrangement. Each trip is considered case by case.",
  serviceRegionName: "Northeast South Dakota",
  url: "https://nmbathupgrades.com",
  phoneDisplay: "(605) 290-6399",
  phoneTel: "+16052906399",
  phoneSchema: "+16052906399",
  email: "info@nmbathupgrades.com",
  city: "Aberdeen",
  region: "SD",
  regionName: "South Dakota",
  country: "US",
  facebookShare: "https://www.facebook.com/share/1E1KCtEjSD/",
  facebookPage: "https://www.facebook.com/NMConstructionIlc",
  hours: null as null | { lines: string[]; openingHours: string[] },
  licenseNumber: null as string | null,
};

export const publicPlace = `${business.city}, ${business.region}`;
