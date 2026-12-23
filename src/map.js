// Office map: OpenStreetMap data from OpenFreeMap (no key needed), drawn by MapLibre in the site's own colours.
import { CO } from './data.mjs';
const el = document.getElementById('mapC'), sec = el.closest('.map'), lang = +document.body.dataset.lang, M = window.maplibregl;
const still = matchMedia('(prefers-reduced-motion:reduce)').matches, touch = matchMedia('(hover:none)').matches, narrow = () => innerWidth < 900;
const O = CO.offices, cards = [...sec.querySelectorAll('.mo')], ctl = sec.querySelector('.map-z');

const zw = (...s) => ['interpolate', ['exponential', 1.6], ['zoom'], ...s], cls = (...c) => ['match', ['get', 'class'], c, true, false], S = (id, layer, type, o) => ({ id, type, source: 'o', 'source-layer': layer, ...o });
const name = ['coalesce', ['get', 'name:en'], ['get', 'name:latin']], txt = (size, extra = {}) => ({ 'text-field': name, 'text-font': ['Noto Sans Bold'], 'text-size': size, 'text-max-width': 8, ...extra }), halo = { 'text-halo-color': '#052123', 'text-halo-width': 1.6 };
const ring = (c, m) => { const p = []; for (let i = 0; i <= 64; i++) { const a = i / 64 * Math.PI * 2; p.push([c[0] + Math.cos(a) * m / 101800, c[1] + Math.sin(a) * m / 110700]); } return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [p] } }; };
const road = (id, c, w, color, min = 5) => [S(id + '-c', 'transportation', 'line', { minzoom: min, filter: cls(...c), layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#041b1d', 'line-width': zw(...w.map((v, i) => i % 2 ? v * 1.35 + .8 : v)) } }), S(id, 'transportation', 'line', { minzoom: min, filter: cls(...c), layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': color, 'line-width': zw(...w) } })];
const style = {
  version: 8, glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf', light: { anchor: 'map', color: '#fff0dc', intensity: .42, position: [1.4, 215, 42] },
  sources: { o: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' }, r: { type: 'geojson', data: { type: 'FeatureCollection', features: O.map(o => ring(o.at, 95)) } }, n: { type: 'geojson', data: { type: 'FeatureCollection', features: [] } } },
  layers: [
    { id: 'bg', type: 'background', paint: { 'background-color': '#0a3235' } },
    S('green', 'landcover', 'fill', { paint: { 'fill-color': '#12463c', 'fill-opacity': .8 } }), S('park', 'park', 'fill', { paint: { 'fill-color': '#155043' } }), S('use', 'landuse', 'fill', { filter: cls('school', 'university', 'college', 'hospital', 'stadium', 'pitch', 'cemetery'), paint: { 'fill-color': '#0f4143' } }),
    S('water', 'water', 'fill', { paint: { 'fill-color': '#1d6f80' } }), S('river', 'waterway', 'line', { paint: { 'line-color': '#1d6f80', 'line-width': zw(12, 1, 18, 8) } }), S('air', 'aeroway', 'line', { minzoom: 11, paint: { 'line-color': '#1a5457', 'line-width': zw(11, 2, 16, 40) } }),
    S('path', 'transportation', 'line', { minzoom: 15, filter: cls('path', 'track'), paint: { 'line-color': '#2d6b6d', 'line-width': 1.2, 'line-dasharray': [2, 2] } }),
    ...road('lane', ['minor', 'service'], [12, .4, 15, 2.6, 18, 17], '#37797b', 12.5), ...road('mid', ['tertiary', 'secondary'], [10, .6, 14, 4, 18, 26], '#5c9fa0', 10), ...road('big', ['primary', 'trunk', 'motorway'], [7, 1, 12, 3, 15, 8, 18, 34], '#e9c79a', 6),
    S('rail', 'transportation', 'line', { filter: cls('rail', 'transit'), minzoom: 11, paint: { 'line-color': '#f08f86', 'line-width': zw(11, 1, 16, 3), 'line-dasharray': [4, 2] } }),
    { id: 'ring', type: 'fill', source: 'r', minzoom: 13.5, paint: { 'fill-color': '#ff5a50', 'fill-opacity': .2 } }, { id: 'ring-l', type: 'line', source: 'r', minzoom: 13.5, paint: { 'line-color': '#ff7a70', 'line-width': 2 } },
    S('b3', 'building', 'fill-extrusion', { minzoom: 14, paint: { 'fill-extrusion-color': ['interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 8], 0, '#3f8183', 20, '#62a9a8', 45, '#b7dedb'], 'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 15, ['*', 1.9, ['coalesce', ['get', 'render_height'], 8]]], 'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0], 'fill-extrusion-opacity': .92 } }),
    { id: 'near', type: 'fill-extrusion', source: 'n', paint: { 'fill-extrusion-color': '#ffb9a0', 'fill-extrusion-height': ['get', 'h'], 'fill-extrusion-opacity': .96 } },
    S('t-road', 'transportation_name', 'symbol', { minzoom: 14, layout: txt(zw(14, 11, 18, 16), { 'symbol-placement': 'line', 'text-max-angle': 30 }), paint: { 'text-color': '#d7efec', ...halo } }),
    S('t-poi', 'poi', 'symbol', { minzoom: 15, filter: ['all', cls('railway', 'bus', 'place_of_worship', 'school', 'college', 'hospital', 'park', 'bank'), ['<', ['get', 'rank'], 18]], layout: txt(12.5, { 'text-variable-anchor': ['top', 'bottom', 'left', 'right'], 'text-radial-offset': .3 }), paint: { 'text-color': '#ffdcb0', ...halo } }),
    S('t-place', 'place', 'symbol', { filter: cls('city', 'town', 'suburb', 'quarter', 'neighbourhood', 'village'), maxzoom: 16.5, layout: txt(zw(9, 12, 15, 18), { 'text-letter-spacing': .02 }), paint: { 'text-color': '#fff', ...halo } })
  ]
};

const pad = () => narrow() ? { top: 80, bottom: 80, left: 20, right: 20 } : { top: 90, bottom: 60, left: Math.min(560, innerWidth * .36), right: 60 };
const bounds = [[Math.min(...O.map(o => o.at[0])), Math.min(...O.map(o => o.at[1]))], [Math.max(...O.map(o => o.at[0])), Math.max(...O.map(o => o.at[1]))]];
let map; try {
  map = new M.Map({ container: el.appendChild(Object.assign(document.createElement('div'), { className: 'map-g' })), style, bounds, fitBoundsOptions: { padding: pad() }, pitch: 35, bearing: -12, maxPitch: 65, minZoom: 10, maxZoom: 18, scrollZoom: false, dragPan: !touch, dragRotate: !touch, attributionControl: false, fadeDuration: 150, pixelRatio: Math.min(devicePixelRatio, 1.5), canvasContextAttributes: { antialias: true } });
} catch { /* no WebGL: the picture of the map stays */ }
if (map) {
  const pins = O.map((o, i) => { const d = document.createElement('button'); d.type = 'button'; d.className = 'pin'; d.innerHTML = `<b>${o.t[lang]}</b><span>${o.s}</span>`; d.onclick = () => go(i); return new M.Marker({ element: d, anchor: 'bottom' }).setLngLat(o.at).addTo(map); });
  const mark = k => { cards.forEach((c, i) => { c.classList.toggle('on', i === k); c.querySelector('button').setAttribute('aria-pressed', i === k); }); pins.forEach((p, i) => p.getElement().classList.toggle('on', i === k)); };
  const go = k => { mark(k); map.once('moveend', () => map.once('idle', () => warm(k))); const o = { center: O[k].at, zoom: narrow() ? 16.2 : 16.9, pitch: 59, bearing: k ? 24 : -28, padding: pad() }; still ? map.jumpTo(o) : map.flyTo({ ...o, duration: 3200, curve: 1.3, essential: false }); };
  const both = () => { mark(-1); map.fitBounds(bounds, { padding: pad(), pitch: 35, bearing: -12, duration: still ? 0 : 2200 }); };
  // warm up the buildings around the office we flew to
  const warm = k => { const at = O[k].at, seen = new Set(), f = []; for (const b of map.querySourceFeatures('o', { sourceLayer: 'building' })) { const g = b.geometry, ps = g.type === 'Polygon' ? [g.coordinates] : g.coordinates; for (const p of ps) { const r = p[0], c = [0, 1].map(j => r.reduce((s, q) => s + q[j], 0) / r.length), d = Math.hypot((c[0] - at[0]) * 101800, (c[1] - at[1]) * 110700), id = c.map(v => v.toFixed(5)).join(); if (d > 62 || seen.has(id)) continue; seen.add(id); f.push({ type: 'Feature', properties: { h: 1.9 * (b.properties.render_height || 8) + .6 }, geometry: { type: 'Polygon', coordinates: [r.map(q => q.map((v, j) => c[j] + (v - c[j]) * 1.04))] } }); } } map.getSource('n').setData({ type: 'FeatureCollection', features: f }); };
  cards.forEach((c, i) => c.querySelector('button').onclick = () => go(i)); ctl.onclick = e => { const z = e.target.closest('button')?.dataset.z; if (z === undefined) return; z === '0' ? both() : map.easeTo({ zoom: map.getZoom() + +z, duration: 350 }); };
  map.once('idle', () => { sec.classList.add('live'); ctl.hidden = false; const io = new IntersectionObserver(e => { if (e.at(-1).isIntersecting) { io.disconnect(); setTimeout(() => go(Math.max(0, O.findIndex(o => location.search.includes(o.id)))), 500); } }, { threshold: .45 }); io.observe(sec); });
  window.officeMap = map;
}
