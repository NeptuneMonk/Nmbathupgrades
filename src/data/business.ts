/**
 * Verified NAP. Change a value here and it updates the footer, contact page,
 * map link, and structured data together.
 *
 * TODO(owner): hours — set `hours` if you want them public. Leave null to hide them.
 * TODO(owner): license — set `licenseNumber` only with the real number. Leave null to omit it.
 * TODO(owner): Facebook — the share link you provided redirects to `facebookPage`.
 * Confirm that slug. Posts were not readable without a login, so nothing was copied from the page.
 */
export const business = {
  name: "NM Bath Upgrades",
  legalName: "NM Construction LLC",
  dbaLine: "NM Bath Upgrades is a d/b/a of NM Construction LLC.",
  url: "https://nmbathupgrades.com",
  phoneDisplay: "(605) 290-6399",
  phoneTel: "+16052906399",
  phoneSchema: "+1-605-290-6399",
  street: "409 S Dakota St",
  city: "Aberdeen",
  region: "SD",
  regionName: "South Dakota",
  postalCode: "57401",
  country: "US",
  latitude: 45.461033,
  longitude: -98.47457,
  facebookShare: "https://www.facebook.com/share/1E1KCtEjSD/",
  facebookPage: "https://www.facebook.com/NMConstructionIlc",
  hours: null as null | { lines: string[]; openingHours: string[] },
  licenseNumber: null as string | null,
};

export const addressLine = `${business.street}, ${business.city}, ${business.region} ${business.postalCode}`;

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressLine)}`;
