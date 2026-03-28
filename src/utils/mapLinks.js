/**
 * Google Maps URLs for branches.
 *
 * - With `lat` + `lng` set on a branch, destination uses coordinates.
 * - Otherwise uses `mapQuery` or `address` (encoded for dir/embed).
 *
 * To switch all links to coordinate-based routing later, fill `lat`/`lng` in `branches.js`.
 */

/**
 * @param {{ lat?: number | null, lng?: number | null, mapQuery?: string, address?: string }} branch
 * @returns {string} Destination string for Maps (coords or free-text address)
 */
export function getMapsDestination(branch) {
  const lat = branch.lat;
  const lng = branch.lng;
  if (lat != null && lng != null && !Number.isNaN(Number(lat)) && !Number.isNaN(Number(lng))) {
    return `${Number(lat).toFixed(6)},${Number(lng).toFixed(6)}`;
  }
  const q = branch.mapQuery?.trim() || branch.address?.trim() || '';
  return q;
}

/**
 * Turn-by-turn directions (new tab).
 * @param {{ lat?: number | null, lng?: number | null, mapQuery?: string, address?: string }} branch
 */
export function getGoogleMapsDirectionsUrlForBranch(branch) {
  const dest = getMapsDestination(branch);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`;
}

/**
 * Embedded map (no API key) — updates when branch / query changes.
 * @param {{ lat?: number | null, lng?: number | null, mapQuery?: string, address?: string }} branch
 * @param {{ zoom?: number, hl?: string }} [opts]
 */
export function getGoogleMapsEmbedUrlForBranch(branch, opts = {}) {
  const zoom = opts.zoom ?? 15;
  const hl = opts.hl ?? 'en';
  const q = getMapsDestination(branch);
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${zoom}&output=embed&hl=${encodeURIComponent(hl)}`;
}
