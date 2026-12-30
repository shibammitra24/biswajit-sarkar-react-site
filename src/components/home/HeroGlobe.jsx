import { useEffect, useRef } from 'react';
import createGlobe from 'cobe';
import { heroCities } from '../../data/heroCities';
import { useTranslations } from '../../i18n/LanguageContext';
import rows from '../../i18n/home.json';
import { facing, pointOnArc, project, separation, toVector, unrollZoom } from '../../utils/globe';

const CITIES = heroCities.map((city) => ({ ...city, vector: toVector(city.at) }));
const HUB = CITIES[0].vector;
const ROUTES = CITIES.slice(1).map((city, i) => {
  const distance = separation(HUB, city.vector);
  return {
    to: city.vector,
    distance,
    lift: 0.04 + 0.045 * distance,
    start: 250 + i * 260,
    duration: 700 + 700 * distance,
  };
});

/* The globe turns `reach` degrees either side of longitude `centre`, or rests at `still` when
   the visitor prefers reduced motion. Smaller screens show less of it, so it stays closer to
   India there; the phone's tilt lifts India clear of the case card, and `furthest` leaves out
   the New York route, whose end would be out of sight. */
const WIDE = { centre: 27, reach: 21, still: 9, tilt: 0.24, furthest: Math.PI };
const TABLET = { centre: 58, reach: 11, still: 52, tilt: 0.24, furthest: Math.PI };
const PHONE = { ...TABLET, tilt: -0.15, furthest: 1.6 };
const cameraFor = (width) => {
  if (width < 600) return PHONE;
  return width < 900 ? TABLET : WIDE;
};
const SWAY_PERIOD = 32000;
const STEPS = 72;
const PULSE = 5200; // time a highlight takes to run along a route
/* Scrolling through the hero (0 to 1) lifts the globe to the middle, then unrolls it into a map. */
const LEAVE = [0, 0.26]; // the hero text and cards fade out
const RISE = [0, 0.5];
const UNROLL = [0.3, 0.74];
const ARRIVE = [0.68, 0.84]; // the map's heading and office details fade in
const MAP_LATITUDE = 18; // middle of the part of the map kept clear of the text
const SEA = [232, 242, 255]; // the same blue as COBE's baseColor below
const NAVY = '#133c6e';
const ORANGE = '#ff7a30';

const easeOut = (t) => 1 - (1 - t) ** 4;
const clamp01 = (t) => Math.min(Math.max(t, 0), 1);
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);
const during = ([from, to], t) => smooth(clamp01((t - from) / (to - from)));

/* heroRef: the pinned hero, inside the taller track that is scrolled through.
   slotRef: the space the globe fills before scrolling. mapRef: the map's heading and details.
   onView receives 'globe', 'moving' or 'map'. */
export default function HeroGlobe({
  playing,
  reducedMotion,
  selected,
  onSelect,
  onView,
  heroRef,
  slotRef,
  mapRef,
}) {
  const t = useTranslations(rows);
  const stageRef = useRef(null);
  const landRef = useRef(null);
  const routesRef = useRef(null);
  const labelRefs = useRef([]);
  const latest = useRef({ playing, selected });
  const redraw = useRef(null);

  useEffect(() => {
    latest.current = { playing, selected };
    redraw.current?.();
  }, [playing, selected]);

  useEffect(() => {
    const stage = stageRef.current;
    const holder = landRef.current;
    const hero = heroRef.current;
    const track = hero.parentElement;
    const slot = slotRef.current;
    const map = mapRef.current;
    const canvas = routesRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let view;
    let globe;
    let frame = 0;
    let last = 0;
    let clock = reducedMotion ? 1e5 : 0;
    let dragOffset = 0;
    let drag = null;
    let onScreen = true;
    let progress = null; // smoothed scroll position through the track
    let shownView = '';
    let spots = []; // where each city was last drawn

    /* Fades the Arctic and Antarctica out of the flat map, behind the text above and below it. */
    function hidePoles(yOf, strength) {
      if (!strength) return;
      const { width, height } = view;
      const sea = (alpha) => `rgba(${SEA.join()}, ${alpha})`;
      const fade = (solid, clear, top, bottom) => {
        const gradient = ctx.createLinearGradient(0, solid, 0, clear);
        gradient.addColorStop(0, sea(strength));
        gradient.addColorStop(1, sea(0));
        ctx.fillStyle = gradient;
        ctx.fillRect(0, top, width, bottom - top);
      };
      fade(yOf(77), yOf(68), 0, yOf(68));
      fade(yOf(-59), yOf(-54), yOf(-54), height);
    }

    function drawRoutes(place, flat) {
      const chosen = latest.current.selected;
      // The great circles would cross the pole on a flat map, so they ease into plain curves.
      const plain = smooth(clamp01(flat / 0.45));
      ctx.lineCap = 'round';
      ctx.strokeStyle = ORANGE;
      ROUTES.forEach(({ to, distance, lift, start, duration }, index) => {
        const strength = distance > view.camera.furthest ? flat : 1;
        if (!strength) return;
        const muted = chosen !== 0 && chosen !== index + 1 ? 1 - 0.6 * flat : 1;
        const strong = chosen === index + 1 ? flat : 0;
        const drawn = easeOut(clamp01((clock - start) / duration));
        const pulse = ((clock - start) / PULSE + index * 0.21) % 1;
        const a = place(HUB);
        const b = place(to);
        const rise = Math.hypot(b.x - a.x, b.y - a.y) * 0.24;
        const point = (s) => {
          const arc = pointOnArc(HUB, to, s, lift);
          const p = place(arc.vector, arc.height);
          return {
            x: mix(p.x, mix(a.x, b.x, s), plain),
            y: mix(p.y, mix(a.y, b.y, s) - rise * 4 * s * (1 - s), plain),
            alpha: p.visible ? 1 : plain,
          };
        };
        let from = point(0);
        for (let i = 1; i <= STEPS * drawn; i += 1) {
          const s = i / STEPS;
          const next = point(s);
          const alpha = Math.min(from.alpha, next.alpha) * strength * muted;
          if (alpha > 0) {
            const behind = pulse - s;
            const lit = !reducedMotion && behind > 0 && behind < 0.22 ? 1 - behind / 0.22 : 0;
            ctx.globalAlpha = (0.72 + 0.28 * Math.max(lit, strong)) * alpha;
            ctx.lineWidth = 1.8 + 1.6 * lit + 0.9 * strong;
            ctx.beginPath();
            ctx.moveTo(from.x, from.y);
            ctx.lineTo(next.x, next.y);
            ctx.stroke();
          }
          from = next;
        }
      });
      ctx.globalAlpha = 1;
    }

    function drawCities(place, flat) {
      const { width, height, crowded } = view;
      const chosen = latest.current.selected;
      spots = CITIES.map(({ vector }) => place(vector));
      // The chosen city goes last, on top of its neighbours.
      const order = CITIES.map((_, i) => i).sort((a, b) => (a === chosen) - (b === chosen));
      order.forEach((i) => {
        const p = spots[i];
        const route = ROUTES[i - 1];
        const arrived = route ? clamp01((clock - route.start - route.duration * 0.45) / 400) : 1;
        // Fade out before the city slips behind the edge of the globe or off the screen.
        const margin = mix(38, 8, flat);
        const inside = p.x > margin && p.x < width - margin && p.y < height - 12;
        const facingUs = Math.max(clamp01((p.depth - 0.03) / 0.12), clamp01(flat * 2 - 0.6));
        const alpha = inside ? arrived * facingUs : 0;
        const size = i === chosen ? 6 : 4;
        if (alpha > 0) {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#fff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, size + 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = i === chosen ? ORANGE : NAVY;
          ctx.beginPath();
          ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        // On a small map the Indian cities are too close together to name them all.
        const abroad = CITIES[chosen].abroad;
        const named = i === chosen || CITIES[i].abroad || (i === 0 && abroad);
        const label = labelRefs.current[i];
        if (!label) return; // a last frame can run while the visitor leaves the page
        label.style.opacity = crowded && !named ? alpha * (1 - clamp01(flat * 2)) : alpha;
        label.style.translate = `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`;
      });
    }

    function draw() {
      const { width, height, camera, from, to } = view;
      const p = progress;
      const risen = during(RISE, p);
      const flat = during(UNROLL, p);
      const radius = from.radius * (to.radius / from.radius) ** risen;
      const cy = mix(from.cy, to.cy, risen);
      const cx = width / 2;
      const { centre, reach, still, tilt } = camera;
      const swing = centre + reach * Math.cos((clock / SWAY_PERIOD) * Math.PI * 2);
      const lng = mix(reducedMotion ? still : swing, to.lng, risen);
      const phi = facing(lng) + dragOffset * (1 - risen);

      // COBE draws a globe of 0.8 x half the canvas height, moved by offset.
      const zoom = radius / (0.4 * height);
      globe.update({
        phi,
        flatten: flat,
        scale: zoom / unrollZoom(width / height, flat),
        offset: [0, (2 * (cy - height / 2)) / zoom],
      });
      const place = (vector, lift = 0) => {
        const q = project(vector, phi, tilt, lift, flat);
        return { x: cx + q.x * radius, y: cy - q.y * radius, visible: q.visible, depth: q.depth };
      };

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      hidePoles((lat) => cy - ((lat * Math.PI) / 180) * radius, during([0.58, 0.76], p));
      drawRoutes(place, flat);
      drawCities(place, flat);

      const set = (name, value) => hero.style.setProperty(name, value);
      set('--globe-y', `${(cy - from.radius).toFixed(1)}px`);
      set('--globe-scale', (radius / from.radius).toFixed(4));
      set('--globe-edge', (1 - clamp01(flat * 4)).toFixed(3));
      set('--sea', risen.toFixed(3));
      set('--leave', during(LEAVE, p).toFixed(3));
      set('--arrive', during(ARRIVE, p).toFixed(3));
      let now = 'moving';
      if (p < 0.13) now = 'globe';
      else if (p > 0.76) now = 'map';
      if (now !== shownView) {
        shownView = now;
        onView(now);
      }
    }

    /* How far the visitor has scrolled through the track, from 0 to 1. */
    function scrolled() {
      const distance = track.offsetHeight - hero.offsetHeight;
      const through = clamp01((-track.getBoundingClientRect().top - view.hidden) / distance);
      if (reducedMotion) return through > 0.35 ? 1 : 0; // no movement: globe, then map
      return through;
    }

    function tick(now) {
      // A long gap means the tab was hidden; carry on from where the globe stopped.
      const elapsed = Math.min(now - last, 50);
      last = now;
      if (latest.current.playing && !drag) clock += elapsed;
      const target = scrolled();
      progress = mix(target, progress, Math.exp(-elapsed / 110));
      if (Math.abs(target - progress) < 0.0004) progress = target;
      if (!drag) dragOffset *= Math.exp(-elapsed / 900);
      draw();
      frame = requestAnimationFrame(tick);
    }
    function start() {
      if (frame || reducedMotion || !onScreen) return;
      last = performance.now();
      progress = scrolled(); // the page may have moved a long way while this was off screen
      frame = requestAnimationFrame(tick);
    }
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    /* Measures where the globe starts (cut off by the bottom of the hero) and where the map ends. */
    function layout() {
      const width = hero.clientWidth;
      const height = hero.clientHeight;
      const camera = cameraFor(width);

      // Above 1180px the practice list and case card stand either side (see home-hero.css).
      const room =
        window.innerWidth > 1180 ? width - 2 * (Math.min(width * 0.08, 120) + 240) : width * 1.3;
      const radius = Math.min(slot.clientHeight / 0.58, room, 1240) / 2;
      const top = slot.offsetTop + Math.max(radius * 0.14, slot.clientHeight - radius * 1.6);

      // A hero taller than the screen pins once its bottom edge is in view.
      const hidden = Math.max(0, height - window.innerHeight);
      hero.style.setProperty('--hero-hidden', `${hidden}px`);

      // The map fills the space between its heading and the office details.
      const [heading, details] = map.children;
      const clearTop = map.offsetTop + heading.offsetTop + heading.offsetHeight;
      const clearHeight = map.offsetTop + details.offsetTop - clearTop;
      let across = 320; // degrees of longitude that must fit
      if (width < 900) across = width < 600 ? 208 : 240;
      const perDegree = Math.min(clearHeight / 107, width / across);

      view = {
        width,
        height,
        camera,
        hidden,
        crowded: perDegree < 3.6,
        from: { radius, cy: top + radius },
        to: {
          radius: (perDegree * 180) / Math.PI,
          cy: clearTop + clearHeight / 2 + MAP_LATITUDE * perDegree,
          lng: width < 600 ? 11 : 7,
        },
      };
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      hero.style.setProperty('--globe-size', `${radius * 2}px`);
      progress ??= scrolled();
      if (reducedMotion) progress = scrolled();

      const options = {
        width,
        height,
        theta: camera.tilt,
        // Large high-density screens get slightly softer land instead of a slower animation.
        devicePixelRatio: Math.min(dpr, Math.sqrt(4.5e6 / (width * height))),
      };
      if (globe) globe.update(options);
      else {
        // COBE wraps the canvas in its own element, so React must not manage this canvas.
        const land = document.createElement('canvas');
        holder.replaceChildren(land);
        globe = createGlobe(land, {
          ...options,
          phi: 0,
          dark: 0,
          diffuse: 1,
          shading: 0, // flat colours: baseColor is the sea, mapColor the land
          mapSamples: 26000,
          mapBrightness: 2,
          mapFade: 0.3,
          baseColor: [0.91, 0.95, 1],
          mapColor: [0.16, 0.41, 0.72],
          markerColor: [1, 0.48, 0.19],
          glowColor: [1, 1, 1],
        });
      }
      draw();
    }

    function onPointerDown(e) {
      if (shownView === 'map') {
        const box = stage.getBoundingClientRect();
        const away = spots.map((p) => Math.hypot(p.x + box.left - e.clientX, p.y + box.top - e.clientY));
        const nearest = away.indexOf(Math.min(...away));
        if (away[nearest] < 26) onSelect(nearest);
      }
      if (progress > 0.02) return;
      drag = { x: e.clientX, from: dragOffset };
      stage.setPointerCapture(e.pointerId);
    }
    function onPointerMove(e) {
      if (!drag) return;
      dragOffset = drag.from + (e.clientX - drag.x) / view.from.radius;
      if (!frame) draw();
    }
    function onPointerUp() {
      drag = null;
    }

    function onScroll() {
      if (frame || !onScreen) return;
      progress = scrolled();
      draw();
    }

    const resize = new ResizeObserver(layout);
    [hero, slot, ...map.children].forEach((el) => resize.observe(el));
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    visibility.observe(stage);
    layout();
    start();
    redraw.current = () => {
      if (!frame) draw();
    };
    window.addEventListener('resize', layout);
    if (reducedMotion) window.addEventListener('scroll', onScroll, { passive: true });

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerup', onPointerUp);
    stage.addEventListener('pointercancel', onPointerUp);
    return () => {
      stop();
      redraw.current = null;
      window.removeEventListener('resize', layout);
      window.removeEventListener('scroll', onScroll);
      resize.disconnect();
      visibility.disconnect();
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerup', onPointerUp);
      stage.removeEventListener('pointercancel', onPointerUp);
      globe.destroy();
      holder.replaceChildren();
    };
  }, [reducedMotion, onSelect, onView, heroRef, slotRef, mapRef]);

  return (
    <div
      className="globe-stage"
      ref={stageRef}
      role="img"
      aria-label={t('Globe showing routes from Kolkata to Delhi, Mumbai, Hyderabad, London and New York')}
    >
      <div className="globe-land" ref={landRef} />
      <canvas className="globe-routes" ref={routesRef} />
      {CITIES.map(({ name, side }, i) => (
        <span
          key={name}
          className={`globe-city globe-city--${side}${i === selected ? ' globe-city--chosen' : ''}`}
          ref={(el) => {
            labelRefs.current[i] = el;
          }}
        >
          <span>{t(name)}</span>
        </span>
      ))}
    </div>
  );
}
