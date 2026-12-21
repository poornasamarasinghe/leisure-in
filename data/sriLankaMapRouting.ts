import { projectLatLng } from './sriLankaMapGeo';

export type MapLabelPos = 'left' | 'right' | 'top' | 'bottom';

export interface MapPlace {
  id: string;
  name: string;
  region: string;
  image: string;
  lat: number;
  lng: number;
  x: number;
  y: number;
  labelPos: MapLabelPos;
}

const MAP_PLACE_SEEDS: Array<Omit<MapPlace, 'x' | 'y'>> = [
  { id: 'jaffna', name: 'Jaffna', region: 'North', image: '/temple-lotus.webp', lat: 9.6615, lng: 80.0255, labelPos: 'right' },
  {
    id: 'anuradhapura',
    name: 'Anuradhapura',
    region: 'Cultural Triangle',
    image: '/ancient.webp',
    lat: 8.3114,
    lng: 80.4037,
    labelPos: 'left',
  },
  {
    id: 'trincomalee',
    name: 'Trincomalee',
    region: 'East Coast',
    image: '/unawatuna.webp',
    lat: 8.5874,
    lng: 81.2152,
    labelPos: 'right',
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    region: 'Cultural Triangle',
    image: '/pidurangala.webp',
    lat: 7.957,
    lng: 80.7603,
    labelPos: 'left',
  },
  {
    id: 'polonnaruwa',
    name: 'Polonnaruwa',
    region: 'Cultural Triangle',
    image: '/ritigala.webp',
    lat: 7.9403,
    lng: 81.0188,
    labelPos: 'right',
  },
  { id: 'kandy', name: 'Kandy', region: 'Highlands', image: '/kandy2.webp', lat: 7.2906, lng: 80.6337, labelPos: 'left' },
  { id: 'colombo', name: 'Colombo', region: 'Gateway', image: '/colombocity.webp', lat: 6.9271, lng: 79.8612, labelPos: 'left' },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    region: 'Tea Country',
    image: '/nuwaraeliya.webp',
    lat: 6.9497,
    lng: 80.7891,
    labelPos: 'top',
  },
  { id: 'ella', name: 'Ella', region: 'Uva Hills', image: '/Little Adam’s Peak.webp', lat: 6.8667, lng: 81.0466, labelPos: 'right' },
  {
    id: 'arugam-bay',
    name: 'Arugam Bay',
    region: 'East Coast',
    image: '/bentota1.webp',
    lat: 6.8402,
    lng: 81.8369,
    labelPos: 'right',
  },
  { id: 'yala', name: 'Yala', region: 'Safari', image: '/leopard4.webp', lat: 6.3728, lng: 81.5185, labelPos: 'right' },
  { id: 'mirissa', name: 'Mirissa', region: 'South Coast', image: '/mirissa3.webp', lat: 5.9483, lng: 80.4716, labelPos: 'bottom' },
  { id: 'galle', name: 'Galle', region: 'South Coast', image: '/men.webp', lat: 6.0329, lng: 80.2168, labelPos: 'left' },
];

export const MAP_PLACES: MapPlace[] = MAP_PLACE_SEEDS.map((p) => {
  const { x, y } = projectLatLng(p.lat, p.lng);
  return { ...p, x, y };
});

export const MAP_PLACE_BY_ID: Record<string, MapPlace> = Object.fromEntries(
  MAP_PLACES.map((p) => [p.id, p])
);

export interface PackageMapRoute {
  slug: string;
  label: string;
  duration: string;
  priceLabel: string;
  highlights: string;
  placeIds: string[];
}

export const PACKAGE_MAP_ROUTES: PackageMapRoute[] = [
  {
    slug: '5-day-sri-lanka-highlights',
    label: '5-Day Highlights',
    duration: '5 Days / 4 Nights',
    priceLabel: 'From $350 USD',
    highlights: 'Kandy, Nuwara Eliya, Ella, Yala safari & colonial Galle Fort.',
    placeIds: ['colombo', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'galle', 'colombo'],
  },
  {
    slug: '7-day-cultural-journey',
    label: '7-Day Cultural Journey',
    duration: '7 Days / 6 Nights',
    priceLabel: 'From $485 USD',
    highlights: 'Sigiriya, Polonnaruwa, tea highlands, Yala wildlife & southern coast.',
    placeIds: [
      'colombo',
      'sigiriya',
      'polonnaruwa',
      'kandy',
      'nuwara-eliya',
      'ella',
      'yala',
      'mirissa',
      'galle',
      'colombo',
    ],
  },
  {
    slug: '10-to-14-day-complete-sri-lanka',
    label: '10–14 Day Complete',
    duration: '10 to 14 Days',
    priceLabel: 'From $980 USD',
    highlights: 'Full island circuit from ancient kingdoms to hills, safaris & south coast.',
    placeIds: [
      'colombo',
      'sigiriya',
      'anuradhapura',
      'polonnaruwa',
      'kandy',
      'nuwara-eliya',
      'ella',
      'yala',
      'mirissa',
      'galle',
      'colombo',
    ],
  },
];

interface RoadNode {
  id: string;
  x: number;
  y: number;
}

const JUNCTION_COORDS: Record<string, [number, number]> = {
  'elephant-pass': [9.508, 80.405],
  vavuniya: [8.754, 80.498],
  habarana: [8.039, 80.752],
  dambulla: [7.874, 80.651],
  kurunegala: [7.486, 80.362],
  kalutara: [6.585, 79.961],
  hambantota: [6.143, 81.119],
  monaragala: [6.872, 81.351],
  ampara: [7.291, 81.672],
  buttala: [6.752, 81.242],
};

const NODES: Record<string, RoadNode> = {};
for (const [id, place] of Object.entries(MAP_PLACE_BY_ID)) {
  NODES[id] = { id, x: place.x, y: place.y };
}
for (const [id, [lat, lng]] of Object.entries(JUNCTION_COORDS)) {
  const { x, y } = projectLatLng(lat, lng);
  NODES[id] = { id, x, y };
}

const EDGES: Array<[string, string]> = [
  ['jaffna', 'elephant-pass'],
  ['elephant-pass', 'vavuniya'],
  ['vavuniya', 'anuradhapura'],
  ['vavuniya', 'trincomalee'],
  ['anuradhapura', 'habarana'],
  ['anuradhapura', 'dambulla'],
  ['anuradhapura', 'kurunegala'],
  ['trincomalee', 'habarana'],
  ['habarana', 'sigiriya'],
  ['habarana', 'polonnaruwa'],
  ['sigiriya', 'dambulla'],
  ['sigiriya', 'polonnaruwa'],
  ['polonnaruwa', 'dambulla'],
  ['polonnaruwa', 'ampara'],
  ['ampara', 'arugam-bay'],
  ['dambulla', 'kurunegala'],
  ['dambulla', 'kandy'],
  ['kurunegala', 'colombo'],
  ['kurunegala', 'kandy'],
  ['colombo', 'kandy'],
  ['colombo', 'kalutara'],
  ['kalutara', 'galle'],
  ['galle', 'mirissa'],
  ['mirissa', 'hambantota'],
  ['hambantota', 'yala'],
  ['hambantota', 'buttala'],
  ['kandy', 'nuwara-eliya'],
  ['nuwara-eliya', 'ella'],
  ['ella', 'buttala'],
  ['ella', 'monaragala'],
  ['buttala', 'yala'],
  ['buttala', 'monaragala'],
  ['monaragala', 'arugam-bay'],
  ['monaragala', 'ampara'],
  ['yala', 'monaragala'],
];

const ADJ: Record<string, Array<{ to: string; weight: number }>> = {};
for (const id of Object.keys(NODES)) {
  ADJ[id] = [];
}
for (const [a, b] of EDGES) {
  const na = NODES[a];
  const nb = NODES[b];
  if (!na || !nb) continue;
  const dist = Math.hypot(nb.x - na.x, nb.y - na.y);
  ADJ[a].push({ to: b, weight: dist });
  ADJ[b].push({ to: a, weight: dist });
}

function findNodePath(fromId: string, toId: string): RoadNode[] {
  if (fromId === toId) return [NODES[fromId]];
  const dist: Record<string, number> = {};
  const prev: Record<string, string | null> = {};
  const visited = new Set<string>();

  for (const id of Object.keys(NODES)) {
    dist[id] = Infinity;
    prev[id] = null;
  }
  dist[fromId] = 0;

  while (true) {
    let best: string | null = null;
    let bestD = Infinity;
    for (const id of Object.keys(NODES)) {
      if (!visited.has(id) && dist[id] < bestD) {
        best = id;
        bestD = dist[id];
      }
    }
    if (!best || best === toId) break;
    visited.add(best);

    for (const edge of ADJ[best]) {
      const alt = dist[best] + edge.weight;
      if (alt < dist[edge.to]) {
        dist[edge.to] = alt;
        prev[edge.to] = best;
      }
    }
  }

  const chain: RoadNode[] = [];
  let cur: string | null = toId;
  while (cur) {
    chain.unshift(NODES[cur]);
    cur = prev[cur];
  }
  return chain;
}

function pointsToSmoothSvgPath(pts: Array<{ x: number; y: number }>): string {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M${pts[0].x},${pts[0].y}`;
  if (pts.length === 2) {
    const midX = (pts[0].x + pts[1].x) / 2;
    const midY = (pts[0].y + pts[1].y) / 2;
    const dx = pts[1].x - pts[0].x;
    const dy = pts[1].y - pts[0].y;
    const cx = +(midX - dy * 0.08).toFixed(1);
    const cy = +(midY + dx * 0.08).toFixed(1);
    return `M${pts[0].x},${pts[0].y} Q${cx},${cy} ${pts[1].x},${pts[1].y}`;
  }

  const tension = 0.28;
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];

    const cp1x = +(p1.x + (p2.x - p0.x) * tension).toFixed(1);
    const cp1y = +(p1.y + (p2.y - p0.y) * tension).toFixed(1);
    const cp2x = +(p2.x - (p3.x - p1.x) * tension).toFixed(1);
    const cp2y = +(p2.y - (p3.y - p1.y) * tension).toFixed(1);

    d += ` C${cp1x},${cp1y} ${cp2x},${cp2y} ${p2.x},${p2.y}`;
  }
  return d;
}

export interface RouteLeg {
  fromId: string;
  toId: string;
  pathD: string;
  approxKm: number;
}

export function buildRouteLegs(placeIds: string[]): RouteLeg[] {
  if (placeIds.length < 2) return [];
  const legs: RouteLeg[] = [];
  const KM_PER_PX = 0.52;

  for (let i = 0; i < placeIds.length - 1; i++) {
    const fromId = placeIds[i];
    const toId = placeIds[i + 1];
    const nodes = findNodePath(fromId, toId);
    const pathD = pointsToSmoothSvgPath(nodes);
    let pxLen = 0;
    for (let j = 0; j < nodes.length - 1; j++) {
      pxLen += Math.hypot(nodes[j + 1].x - nodes[j].x, nodes[j + 1].y - nodes[j].y);
    }
    legs.push({
      fromId,
      toId,
      pathD,
      approxKm: Math.max(15, Math.round(pxLen * KM_PER_PX)),
    });
  }
  return legs;
}
