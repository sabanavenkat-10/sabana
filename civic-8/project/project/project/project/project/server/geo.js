// Approximate Chennai-area gazetteer (labelled approximate): centre points for
// haversine distance and nearest-area lookup. Coordinates are rough centroids,
// not survey data — good enough for "about 300 m from T Nagar" style answers.
const AREA_CENTRES = [
  ['Anna Nagar', 13.0878, 80.2165],
  ['Anna Nagar West', 13.0830, 80.2060],
  ['Mogappair', 13.1460, 80.1980],
  ['Ambattur', 13.1143, 80.1548],
  ['Avadi', 13.1160, 80.1100],
  ['Padi', 13.1100, 80.1760],
  ['Korattur', 13.1230, 80.1610],
  ['Madhavaram', 13.1480, 80.2310],
  ['Perambur', 13.1180, 80.2330],
  ['Pulianthope', 13.1170, 80.2470],
  ['Vyasarpadi', 13.1260, 80.2400],
  ['Tondiarpet', 13.1280, 80.2890],
  ['Washermanpet', 13.1230, 80.2810],
  ['Royapuram', 13.1120, 80.2900],
  ['George Town', 13.0930, 80.2870],
  ['Parry\'s Corner', 13.0940, 80.2860],
  ['Broadway', 13.0950, 80.2850],
  ['Egmore', 13.0780, 80.2610],
  ['Chetpet', 13.0780, 80.2520],
  ['Kilpauk', 13.0830, 80.2480],
  ['Purasawalkam', 13.0860, 80.2530],
  ['Ayanavaram', 13.0950, 80.2400],
  ['Kolathur', 13.1120, 80.2160],
  ['Villivakkam', 13.1030, 80.2190],
  ['Pudur', 13.1110, 80.2290],
  ['Nungambakkam', 13.0570, 80.2420],
  ['Choolaimedu', 13.0520, 80.2340],
  ['Kodambakkam', 13.0510, 80.2270],
  ['Vadapalani', 13.0490, 80.2120],
  ['Ashok Nagar', 13.0380, 80.2130],
  ['K K Nagar', 13.0370, 80.2010],
  ['MGR Nagar', 13.0300, 80.2080],
  ['Virugambakkam', 13.0380, 80.1970],
  ['Saligramam', 13.0430, 80.2040],
  ['Teynampet', 13.0500, 80.2520],
  ['Thousand Lights', 13.0530, 80.2570],
  ['T Nagar', 13.0410, 80.2340],
  ['Mambalam', 13.0390, 80.2280],
  ['Saidapet', 13.0220, 80.2230],
  ['RA Puram', 13.0260, 80.2590],
  ['Mandaveli', 13.0230, 80.2630],
  ['Mylapore', 13.0340, 80.2690],
  ['Alwarpet', 13.0330, 80.2560],
  ['Gopalapuram', 13.0430, 80.2620],
  ['Adyar', 13.0060, 80.2570],
  ['Indira Nagar', 13.0040, 80.2640],
  ['Thiruvanmiyur', 12.9830, 80.2600],
  ['Besant Nagar', 12.9990, 80.2670],
  ['Velachery', 12.9800, 80.2210],
  ['Guindy', 13.0080, 80.2200],
  ['Adambakkam', 12.9910, 80.2060],
  ['Pallikaranai', 12.9330, 80.2100],
  ['Medavakkam', 12.9110, 80.1940],
  ['Sholinganallur', 12.9010, 80.2270],
  ['Perungudi', 12.9670, 80.2440],
  ['Thoraipakkam', 12.9400, 80.2340],
  ['Karapakkam', 12.9560, 80.2430],
  ['OMR', 12.9200, 80.2330],
  ['Neelankarai', 12.9570, 80.2600],
  ['Injambakkam', 12.9290, 80.2560],
  ['Ecr', 12.9000, 80.2650],
  ['Pallavaram', 12.9680, 80.1490],
  ['Chromepet', 12.9510, 80.1450],
  ['Tambaram', 12.9240, 80.1000],
  ['Meenambakkam', 12.9880, 80.1710],
  ['Nanganallur', 12.9860, 80.1930],
  ['Pazhavanthangal', 12.9820, 80.1800],
  ['St Thomas Mount', 13.0060, 80.1980],
  ['Porur', 13.0360, 80.1560],
  ['Iyyappanthangal', 13.0440, 80.1470],
  ['Kattupakkam', 13.0480, 80.1340],
  ['Manapakkam', 13.0200, 80.1720],
  ['Moulivakkam', 13.0480, 80.1620],
  ['Maduravoyal', 13.0680, 80.1720],
  ['Koyambedu', 13.0700, 80.1940],
  ['Arumbakkam', 13.0760, 80.2020],
  ['Aminjikarai', 13.0720, 80.2220],
  ['Shenoy Nagar', 13.0830, 80.2230],
  ['Choolai', 13.0930, 80.2460],
  ['Otteri', 13.0950, 80.2500],
  ['Egmore North', 13.0820, 80.2640],
  ['Ennore', 13.2080, 80.3230],
  ['Manali', 13.1780, 80.2900],
  ['Mathur', 13.1600, 80.2600],
  ['Kathivakkam', 13.1940, 80.3080],
  ['Thiruvottiyur', 13.1650, 80.3010],
  ['Tollgate', 13.1410, 80.2960],
  ['Kasimedu', 13.1230, 80.2950],
  ['Erandeepet', 13.0930, 80.2810],
  ['Adyar Bridge', 13.0110, 80.2530],
  ['Kotturpuram', 13.0140, 80.2490],
  ['Nandanam', 13.0200, 80.2460],
];

export const APPROXIMATE = true; // all centres are rough, city-scale approximations

export function haversineM(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function nearestArea(lat, lng, maxMeters = 4000) {
  const la = Number(lat);
  const ln = Number(lng);
  if (!Number.isFinite(la) || !Number.isFinite(ln)) return null;
  let best = null;
  for (const [name, clat, clng] of AREA_CENTRES) {
    const d = haversineM(la, ln, clat, clng);
    if (!best || d < best.distanceM) best = { area: name, distanceM: Math.round(d) };
  }
  if (!best || best.distanceM > maxMeters) return null;
  return best;
}

export function areaCount() {
  return AREA_CENTRES.length;
}
