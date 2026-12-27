/*!
 * EPITUNE — 2027-01-01 New Year Hero : "Golden Morning Horizon" motion module (v2)
 * ============================================================================
 * Turns the dark hero section (the <section> holding #chromatinHeroCanvas) of
 * epitune.github.io/index.html into the light "Golden Morning" hero:
 *   - swaps the background to golden-morning artwork with Ken Burns breathing (13 s)
 *   - adds Canvas 2D motion v2: nucleosome orbs (+65 % rise / swim), 18 bio-sparkles,
 *     up to 16 chromatin links with +60 % faster pulses, comet trails and
 *     bio-ripple rings, livelier morning light rays
 *   - applies the light theme (glass header, light CI lockup, indigo EPIGEN NOW,
 *     light headline gradient / copy / 3 buttons / SCROLL DOWN cue)
 *   - hides the old dark canvas and leaves every other section untouched
 *
 * HOW TO ADD TO index.html (2 lines):
 *   1) Copy this file (motion-module.js) AND the assets/ folder
 *      (assets/bg-2-golden-morning.png) next to index.html.
 *      (Or set window.EPITUNE_GOLDEN_MOTION = { bgUrl: 'your/path.png' } first.)
 *   2) Add before </body>:   <script src="motion-module.js"></script>
 *
 * To revert: remove that <script> tag.  No existing markup or CSS is edited.
 * Honors prefers-reduced-motion, halves particles under 768px, pauses off-screen.
 * ============================================================================
 */
(function () {
  'use strict';

var MODULE_CSS = "/* ---------- layers injected into the hero section ---------- */\n.gm-bg { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }\n.gm-bg-img {\n  position: absolute; inset: -3%;\n  background-size: cover; background-position: center center; background-repeat: no-repeat;\n  transform-origin: center center; transform: translate3d(0, 0, 0) scale(1); will-change: transform;\n}\n.gm-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; }\n.gm-veil {\n  position: absolute; inset: 0; pointer-events: none;\n  background: linear-gradient(90deg,\n    rgba(255, 252, 247, 0.93) 0%,\n    rgba(255, 252, 247, 0.88) 22%,\n    rgba(255, 252, 247, 0.72) 36%,\n    rgba(255, 252, 247, 0.44) 46%,\n    rgba(255, 252, 247, 0.17) 55%,\n    rgba(255, 252, 247, 0.03) 64%,\n    rgba(255, 252, 247, 0) 70%) !important;\n}\n\n/* ---------- light theme : hero section ---------- */\nsection.gm-light { background-color: #F6FAFF !important; }\n.gm-light [data-i18n=\"heroEyebrow\"] { color: #0052CC !important; }\n.gm-light .gm-eyebrow {\n  background: rgba(255, 255, 255, 0.78) !important;\n  border: 1px solid rgba(0, 82, 204, 0.22) !important;\n  box-shadow: 0 8px 24px -14px rgba(0, 82, 204, 0.45) !important;\n  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);\n}\n.gm-light .gm-eyebrow > span:first-child { background: #00A8E8 !important; }\n.gm-light [data-i18n=\"heroHeadline\"] { color: #0F172A !important; }\n.gm-light [data-i18n=\"heroHeadline\"] span {\n  background-image: linear-gradient(93deg, #0052CC 0%, #3B5BDB 18%, #6D28D9 46%, #7C3AED 66%, #0891B2 100%) !important;\n  -webkit-background-clip: text !important; background-clip: text !important;\n  color: transparent !important; -webkit-text-fill-color: transparent !important;\n}\n.gm-light [data-i18n=\"heroSubcopy\"] { color: #334155 !important; }\n.gm-light a.gm-btn-science { background: #0052CC !important; box-shadow: 0 14px 28px -12px rgba(0, 82, 204, 0.58), 0 2px 8px rgba(0, 82, 204, 0.22) !important; }\n.gm-light a.gm-btn-science:hover { background: #1D4ED8 !important; }\n.gm-light a.gm-btn-pipeline {\n  background: rgba(255, 255, 255, 0.94) !important; color: #0F172A !important;\n  border: 1px solid #CBD5E1 !important; box-shadow: 0 10px 22px -14px rgba(15, 23, 42, 0.35) !important;\n  -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px);\n}\n.gm-light a.gm-btn-pipeline:hover { background: #FFFFFF !important; }\n.gm-light a.gm-btn-now {\n  box-shadow: 0 14px 28px -12px rgba(124, 58, 237, 0.55), 0 4px 12px -4px rgba(6, 182, 212, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.28) !important;\n}\n.gm-light a.gm-btn-now:hover { transform: translateY(-1px); }\n.gm-light a.gm-scroll-cue { color: #334155 !important; text-shadow: 0 0 10px rgba(255, 255, 255, 0.95), 0 0 2px rgba(255, 255, 255, 0.9); }\n.gm-light a.gm-scroll-cue:hover { color: #0052CC !important; }\n.gm-light a.gm-scroll-cue > div { border-color: rgba(15, 23, 42, 0.35) !important; box-shadow: 0 0 12px rgba(255, 255, 255, 0.85); }\n.gm-light a.gm-scroll-cue .w-1 { background: #0052CC !important; }\n\n/* ---------- light theme : fixed header ---------- *//* short desktop windows (e.g. 1280×720): keep the buttons clear of SCROLL DOWN */\n@media (min-width: 1024px) and (max-height: 780px) {\n  section.gm-light .hero-content { padding-bottom: 6rem !important; }\n}\n\n#mainHeader.gm-light-header {\n  background-color: rgba(255, 255, 255, 0.82) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(150%) !important; backdrop-filter: blur(18px) saturate(150%) !important;\n  border-bottom: 1px solid rgba(15, 23, 42, 0.08) !important;\n  box-shadow: 0 10px 30px -20px rgba(15, 23, 42, 0.28) !important;\n}\n#mainHeader.gm-light-header .epi-ci-logo-dark { display: none !important; }\n#mainHeader.gm-light-header .epi-ci-logo-light { display: block !important; }\n#mainHeader.gm-light-header a[data-scroll=\"top\"] span { color: #0052CC !important; }\n#mainHeader.gm-light-header .nav-link { color: #1E293B !important; }\n#mainHeader.gm-light-header .nav-link:hover { color: #0052CC !important; }\n#mainHeader.gm-light-header .nav-link-now {\n  color: #4338CA !important; background: #EEF2FF !important; border: 1px solid #A5B4FC !important;\n  box-shadow: 0 2px 10px -6px rgba(79, 70, 229, 0.55) !important;\n}\n#mainHeader.gm-light-header .nav-link-now:hover { background: #E0E7FF !important; color: #3730A3 !important; }\n#mainHeader.gm-light-header .nav-link-now .now-dot { background: #6366F1 !important; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.18) !important; }\n#mainHeader.gm-light-header .lang-btn { color: #0F172A !important; border-color: #CBD5E1 !important; background: rgba(255, 255, 255, 0.72); }\n#mainHeader.gm-light-header #btnKo { color: #0052CC !important; }\n#mainHeader.gm-light-header #btnEn, #mainHeader.gm-light-header #btnJa { color: #475569 !important; }\n#mainHeader.gm-light-header .sitemap-btn { color: #0F172A !important; }\n#mainHeader.gm-light-header .sitemap-btn:hover { background: rgba(15, 23, 42, 0.06) !important; }";

/*!
 * Epitune — Golden Morning Hero Motion Engine  (Canvas 2D, dependency-free)
 * ---------------------------------------------------------------------------
 * v2 "vivid" edition — a livelier read of the same golden-morning artwork:
 *   1. Ken Burns background breath   (13 s loop, scale 1.0 -> 1.055 + drift)
 *   2. Floating nucleosome / cell orbs (28 desktop / 14 phones, right 55%)
 *      + a 2nd depth layer of 18 gold/cyan bio-sparkles (9 on phones)
 *   3. Chromatin network links (up to 16) + faster pulses with comet trails,
 *      and a soft "bio-ripple" ring when a pulse lands on an orb node
 *   4. Diagonal morning light-ray shimmer (faster sweep, stronger contrast)
 *
 * Left 45% stays clear for headline copy (particles are restricted to the right
 * 55% and fade out toward the boundary). Honors prefers-reduced-motion, pauses
 * when the hero is off-screen or the tab is hidden, caps DPR at 2.
 *
 * API:  var gm = GoldenMotion.create(rootEl, { bgEl, canvas, bgUrl, autoplay });
 *       gm.play() / gm.pause() / gm.renderAt(seconds) / gm.getMetrics()
 */
(function (global) {
  'use strict';

  var TAU = Math.PI * 2;
  var STATIC_TIME = 3.6;          // single frame drawn when reduced motion is requested
  var KEN_BURNS_PERIOD = 13;      // v2: seconds — one full breath (was 18)
  var KEN_BURNS_AMOUNT = 0.055;   // v2: 1.0 -> 1.055 (was 1.045)
  var MAX_ORBS = 28;
  var MAX_SPARKLES = 18;          // v2: bio-sparkle layer (9 on phones)
  var MAX_LINKS = 16;             // v2: active chromatin links (was 11)
  var RISE_SPEED_MULT = 1.65;     // v2: orb rise speed +65 %
  var SWAY_AMP_MULT = 1.65;       // v2: horizontal swim amplitude +65 %
  var PULSE_SPEED_MULT = 1.60;    // v2: pulse travel speed +60 %
  var PULSE_TRAIL_STEPS = 6;      // v2: comet-trail embers behind each pulse
  var PULSE_TRAIL_SPAN = 0.17;    // v2: trail length as a fraction of the link
  var RIPPLE_LIFE = 0.9;          // v2: seconds a bio-ripple ring takes to fade
  var RIPPLE_REACH = 24;          // v2: px (×S) the ripple ring travels past the orb rim
  var MOBILE_BREAKPOINT = 768;

  var PALETTES = {
    gold:      { rgb: '255,186,74',  rim: '255,216,132', core: '255,172,50',  glow: '255,198,102' },
    champagne: { rgb: '236,206,160', rim: '255,240,216', core: '230,184,118', glow: '245,218,174' },
    cyan:      { rgb: '34,186,226',  rim: '128,228,248', core: '40,178,216',  glow: '74,202,236'  },
    violet:    { rgb: '144,114,240', rim: '188,164,255', core: '128,98,228',  glow: '162,134,248' }
  };
  // weighted colour mix (gold-heavy to sit inside the champagne sunrise)
  var PALETTE_ORDER = [
    'gold', 'gold', 'cyan', 'gold', 'champagne', 'cyan', 'violet', 'gold',
    'cyan', 'champagne', 'gold', 'violet', 'gold', 'cyan'
  ];

  // v2: tiny gold / cyan bio-sparkles (2nd depth layer)
  var SPARKLE_PALETTES = {
    gold: { rgb: '255,196,86', core: '255,248,224', halo: '255,212,116' },
    cyan: { rgb: '62,198,236', core: '236,252,255', halo: '104,216,246' }
  };
  var SPARKLE_ORDER = [
    'gold', 'cyan', 'gold', 'gold', 'cyan', 'gold', 'gold', 'cyan', 'gold',
    'gold', 'cyan', 'gold', 'gold', 'cyan', 'gold', 'cyan', 'gold', 'gold'
  ]; // 12 gold / 6 cyan

  // diagonal light rays fanning out from the top-right corner (angles in π·rad)
  // v2: ~28 % faster sweep, ~+33 % sway, ~+15 % peak alpha for a livelier shimmer
  var BEAMS = [
    { ang: 0.620, width: 190, alpha: 0.53, tint: '255,244,216', period: 7.0, phase: 0.0, sway: 0.013, swayPeriod: 10.7 },
    { ang: 0.652, width: 120, alpha: 0.345, tint: '255,240,206', period: 8.6, phase: 1.7, sway: 0.010, swayPeriod: 14.0 },
    { ang: 0.682, width: 250, alpha: 0.64, tint: '255,247,226', period: 7.0, phase: 2.9, sway: 0.016, swayPeriod: 12.3 },
    { ang: 0.714, width: 110, alpha: 0.30, tint: '240,240,255', period: 9.8, phase: 4.1, sway: 0.012, swayPeriod: 15.6 },
    { ang: 0.752, width: 170, alpha: 0.48, tint: '255,236,202', period: 7.8, phase: 5.2, sway: 0.014, swayPeriod: 11.5 }
  ];

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function smoothstep(e0, e1, x) { var t = clamp((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); }
  function frac(x) { return x - Math.floor(x); }
  function hash2(a, b) { return frac(Math.sin(a * 127.1 + b * 311.7) * 43758.5453123); }
  function rgba(rgb, a) { return 'rgba(' + rgb + ',' + (Math.round(a * 1000) / 1000) + ')'; }

  // Deterministic catalogue of 28 orbs (same layout on every load / every frame).
  function buildCatalogue() {
    var rand = mulberry32(20270101);
    var list = [];
    for (var i = 0; i < MAX_ORBS; i++) {
      var depth = 0.30 + 0.70 * Math.pow(rand(), 1.05);
      var pal = PALETTE_ORDER[Math.floor(rand() * PALETTE_ORDER.length)];
      list.push({
        id: i,
        x0: 0.495 + 0.60 * Math.pow(rand(), 0.9),      // right 55% (+ a little bleed off-screen)
        y0: rand() * 1.16,                             // wraps over a 1.16 screen-height band
        depth: depth,
        rBase: (6.5 + 43 * Math.pow(depth, 1.55)) * (0.80 + 0.40 * rand()),
        pal: pal,
        alpha: (0.34 + 0.42 * depth) * (0.82 + 0.28 * rand()),
        rise: (0.0065 + 0.020 * depth) * RISE_SPEED_MULT,   // v2: screen-heights/s, +65 %
        sway: (4 + 13 * depth) * SWAY_AMP_MULT,             // v2: px at reference scale, +65 %
        swaySpeed: 0.18 + 0.26 * rand(),                    // v2: livelier horizontal swim
        swayPhase: rand() * TAU,
        breatheSpeed: 0.62 + 0.85 * rand(),                 // v2: ~+20 %
        breathePhase: rand() * TAU,
        breatheAmp: 0.045 + 0.045 * rand(),
        twinkleSpeed: 0.78 + 1.20 * rand(),                 // v2: ~+25 %
        twinklePhase: rand() * TAU,
        spin: (rand() - 0.5) * 0.62,                        // v2: wider specular sweep
        spinPhase: rand() * TAU
      });
    }
    return list;
  }

  // v2: deterministic catalogue of 18 tiny bio-sparkles (gold / cyan glints).
  function buildSparkles() {
    var rand = mulberry32(20270102);
    var list = [];
    for (var i = 0; i < MAX_SPARKLES; i++) {
      var pal = SPARKLE_ORDER[i % SPARKLE_ORDER.length];
      list.push({
        id: i,
        x0: 0.505 + 0.60 * Math.pow(rand(), 0.9),      // right 55 % (+ a little bleed off-screen)
        y0: rand() * 1.16,
        depth: 0.25 + 0.75 * rand(),                   // decides behind / in front of the orbs
        rBase: 1.5 + 2.5 * rand(),                     // 1.5 – 4 px radius
        pal: pal,
        alpha: 0.55 + 0.40 * rand(),
        rise: 0.005 + 0.013 * rand(),                  // slow drift, screen-heights per second
        sway: 5 + 14 * rand(),                         // px at reference scale
        swaySpeed: 0.16 + 0.30 * rand(),
        swayPhase: rand() * TAU,
        twinkleSpeed: 1.10 + 2.20 * rand(),            // rad/s → 1.8 – 4.6 s twinkle
        twinklePhase: rand() * TAU,
        twinklePow: 1.6 + 1.6 * rand()                 // sharper = crisper glint
      });
    }
    return list;
  }

  // Soft translucent beam sprite (pre-rendered at half resolution and stretched).
  function makeBeam(length, width, tint) {
    var scale = 0.5;
    var w = Math.max(4, Math.round(length * scale));
    var h = Math.max(4, Math.round(width * scale));
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var g = c.getContext('2d');
    var lg = g.createLinearGradient(0, 0, w, 0);
    lg.addColorStop(0, rgba(tint, 0));
    lg.addColorStop(0.10, rgba(tint, 0.80));
    lg.addColorStop(0.42, rgba(tint, 0.42));
    lg.addColorStop(1, rgba(tint, 0));
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    var pg = g.createLinearGradient(0, 0, 0, h);
    pg.addColorStop(0, 'rgba(0,0,0,0)');
    pg.addColorStop(0.18, 'rgba(0,0,0,0.45)');
    pg.addColorStop(0.5, 'rgba(0,0,0,1)');
    pg.addColorStop(0.82, 'rgba(0,0,0,0.45)');
    pg.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in';
    g.fillStyle = pg;
    g.fillRect(0, 0, w, h);
    return c;
  }

  function create(root, options) {
    options = options || {};
    if (!root) return null;
    var bgEl = options.bgEl || root.querySelector(options.bgSelector || '.gm-bg-img');
    var canvas = options.canvas || root.querySelector(options.canvasSelector || '.gm-canvas');
    if (!canvas) return null;
    var ctx = canvas.getContext('2d');
    if (!ctx) return null;
    if (options.bgUrl && bgEl) bgEl.style.backgroundImage = 'url("' + options.bgUrl + '")';

    var catalogue = buildCatalogue();
    var sparkleCatalogue = buildSparkles();
    var W = 1, H = 1, dpr = 1, S = 1, mobile = false;
    var active = [], activeSparkles = [], beams = [];
    var time = 0, running = false, rafId = 0, lastStamp = 0, destroyed = false;
    var reduced = false, onScreen = true;
    var lastLinks = 0, lastPulses = 0, lastRipples = 0, lastSparkles = 0;

    var mq = global.matchMedia ? global.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var ro = null, io = null;

    function resize() {
      var rect = root.getBoundingClientRect();
      W = Math.max(1, Math.round(rect.width));
      H = Math.max(1, Math.round(rect.height));
      dpr = Math.min(global.devicePixelRatio || 1, 2);
      S = clamp(Math.min(W, H) / 820, 0.5, 1.10);
      mobile = (global.innerWidth || W) < MOBILE_BREAKPOINT;

      active = [];
      for (var i = 0; i < catalogue.length; i++) {
        if (mobile && (i % 2 === 1)) continue;   // phones: half the particles (14)
        active.push(catalogue[i]);
      }
      active.sort(function (a, b) { return a.depth - b.depth; });

      activeSparkles = [];
      for (var s = 0; s < sparkleCatalogue.length; s++) {
        if (mobile && (s % 2 === 1)) continue;   // phones: half the sparkles (9)
        activeSparkles.push(sparkleCatalogue[s]);
      }

      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      buildBeams();
    }

    function buildBeams() {
      var len = Math.round(Math.hypot(W, H) * 1.12);
      beams = [];
      for (var i = 0; i < BEAMS.length; i++) {
        var b = BEAMS[i];
        var bw = b.width * S;
        beams.push({ cfg: b, img: makeBeam(len, bw, b.tint), len: len, width: bw });
      }
    }

    function sample(p, t) {
      var yN = p.y0 + p.rise * t;
      yN = yN - Math.floor(yN / 1.16) * 1.16;
      var y = (yN - 0.08) * H;
      var ph = t * p.swaySpeed + p.swayPhase;
      // v2: wider primary sine + a small 2nd harmonic for an organic "swimming" path
      var x = p.x0 * W + p.sway * S * (Math.sin(ph) + 0.28 * Math.sin(2 * ph + 0.7));
      var r = p.rBase * S * (1 + p.breatheAmp * Math.sin(t * p.breatheSpeed + p.breathePhase));
      var lf = smoothstep(0.455, 0.545, x / W);      // left text zone stays clear
      var tw = 0.88 + 0.12 * Math.sin(t * p.twinkleSpeed + p.twinklePhase);
      return { p: p, x: x, y: y, r: r, a: p.alpha * tw * lf, lf: lf };
    }

    // v2: bio-sparkle sample — twinkle fades smoothly from 0 to 1 and back
    function sampleSparkle(p, t) {
      var yN = p.y0 + p.rise * t;
      yN = yN - Math.floor(yN / 1.16) * 1.16;
      var y = (yN - 0.08) * H;
      var x = p.x0 * W + p.sway * S * Math.sin(t * p.swaySpeed + p.swayPhase);
      var lf = smoothstep(0.455, 0.545, x / W);      // left text zone stays clear
      var s = Math.sin(t * p.twinkleSpeed + p.twinklePhase);
      var tw = s > 0 ? Math.pow(s, p.twinklePow) : 0;
      var a = p.alpha * (0.08 + 0.92 * tw) * lf;
      var r = p.rBase * (0.66 + 0.36 * S) * (0.85 + 0.30 * tw);
      return { p: p, x: x, y: y, r: r, a: a, tw: tw, lf: lf };
    }

    function drawRays(t) {
      if (!beams.length) return;
      var ox = W * 0.88, oy = -H * 0.08;
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      for (var i = 0; i < beams.length; i++) {
        var b = beams[i], c = b.cfg;
        var breathe = 0.5 + 0.5 * Math.sin(TAU * t / c.period + c.phase);
        // v2: deeper trough / brighter crest (stronger contrast) and a wider shimmer swing
        var shimmer = 0.80 + 0.20 * Math.sin(TAU * t / (c.period * 0.5) + c.phase * 2.1);
        var alpha = c.alpha * (0.28 + 0.72 * breathe) * shimmer;
        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(c.ang * Math.PI + c.sway * Math.sin(TAU * t / c.swayPeriod + c.phase * 1.3));
        ctx.globalAlpha = clamp(alpha, 0, 1);
        ctx.drawImage(b.img, 0, -b.width / 2, b.len, b.width);
        ctx.restore();
      }
      ctx.restore();
    }

    function drawPulse(a, b, env, u, tone, size) {
      var fade = Math.sin(Math.PI * u);
      if (fade <= 0.01) return;
      var x = a.x + (b.x - a.x) * u;
      var y = a.y + (b.y - a.y) * u;
      var pr = size * S;
      var al = clamp(env * fade, 0, 1);
      // v2: glowing comet trail — fading embers strung behind the pulse along the link
      for (var k = PULSE_TRAIL_STEPS; k >= 1; k--) {
        var ut = u - (PULSE_TRAIL_SPAN * k) / PULSE_TRAIL_STEPS;
        if (ut <= 0.005) continue;
        var taper = 1 - k / (PULSE_TRAIL_STEPS + 1);
        var ta = al * Math.pow(taper, 1.6) * 0.80;
        if (ta < 0.012) continue;
        var tx = a.x + (b.x - a.x) * ut;
        var ty = a.y + (b.y - a.y) * ut;
        var tr = pr * taper * 1.15;
        var tg = ctx.createRadialGradient(tx, ty, 0, tx, ty, tr * 2.6);
        tg.addColorStop(0, rgba(tone, 0.85 * ta));
        tg.addColorStop(0.5, rgba(tone, 0.35 * ta));
        tg.addColorStop(1, rgba(tone, 0));
        ctx.fillStyle = tg;
        ctx.beginPath(); ctx.arc(tx, ty, tr * 2.6, 0, TAU); ctx.fill();
      }
      var g = ctx.createRadialGradient(x, y, 0, x, y, pr * 4.2);
      g.addColorStop(0, rgba('255,253,242', 0.98 * al));
      g.addColorStop(0.22, rgba(tone, 0.80 * al));
      g.addColorStop(0.55, rgba(tone, 0.30 * al));
      g.addColorStop(1, rgba(tone, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, pr * 4.2, 0, TAU); ctx.fill();
      ctx.fillStyle = rgba('255,255,252', 1.0 * al);
      ctx.beginPath(); ctx.arc(x, y, pr * 0.60, 0, TAU); ctx.fill();
      lastPulses++;
    }

    // Collect candidate links (pair must be close enough + inside its active envelope).
    function collectNetwork(items, t) {
      lastLinks = 0; lastPulses = 0; lastRipples = 0;
      var picked = [];
      var n = items.length;
      if (!n) return picked;
      var D = (0.19 * Math.min(W, H) + 26 * S) * (mobile ? 1.55 : 1);  // ≈ 200 px at 1440×900
      var cands = [];
      for (var i = 0; i < n; i++) {
        var a = items[i];
        if (a.a < 0.10) continue;
        for (var j = i + 1; j < n; j++) {
          var b = items[j];
          if (b.a < 0.10) continue;
          var dx = b.x - a.x, dy = b.y - a.y;
          var d2 = dx * dx + dy * dy;
          if (d2 > D * D) continue;
          var d = Math.sqrt(d2);
          if (d < 1) continue;
          var h = hash2(a.p.id + 1, b.p.id + 1);
          var period = 6.5 + h * 4.5;                 // 6.5 – 11 s appear / fade cycle per pair
          var w = Math.sin(TAU * (t / period + h * 3.7));
          var env = clamp((w - 0.02) / 0.98, 0, 1);
          env = env * env * (3 - 2 * env);
          if (env < 0.02) continue;
          var prox = 1 - d / D;
          var strength = env * Math.pow(prox, 0.60) * (0.60 + 0.40 * Math.min(a.p.depth, b.p.depth));
          if (strength < 0.05) continue;
          cands.push({ a: a, b: b, d: d, env: env, strength: strength, h: h });
        }
      }
      if (!cands.length) return picked;
      cands.sort(function (x, y) { return x.d - y.d; });
      var deg = {}, MAX_DEG = 2;
      for (var k = 0; k < cands.length && picked.length < MAX_LINKS; k++) {
        var c = cands[k];
        var ia = c.a.p.id, ib = c.b.p.id;
        if ((deg[ia] || 0) >= MAX_DEG || (deg[ib] || 0) >= MAX_DEG) continue;
        deg[ia] = (deg[ia] || 0) + 1;
        deg[ib] = (deg[ib] || 0) + 1;
        picked.push(c);
      }
      lastLinks = picked.length;
      return picked;
    }

    function drawLinks(picked) {
      for (var k = 0; k < picked.length; k++) {
        var c = picked[k];
        var pa = c.a, pb = c.b, s = clamp(c.strength, 0, 1);
        var goldFirst = c.h < 0.5;
        var colA = goldFirst ? '255,166,32' : '0,168,220';
        var colB = goldFirst ? '0,168,220' : '255,166,32';
        var aLine = clamp(0.45 + 0.65 * s, 0, 1);
        var lg = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
        lg.addColorStop(0, rgba(colA, aLine));
        lg.addColorStop(0.5, rgba('204,188,142', aLine * 0.82));
        lg.addColorStop(1, rgba(colB, aLine));
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = Math.max(1.2, 1.7 * S * (0.70 + 0.30 * Math.min(pa.p.depth, pb.p.depth)));
        ctx.strokeStyle = lg;
        ctx.beginPath(); ctx.moveTo(pa.x, pa.y); ctx.lineTo(pb.x, pb.y); ctx.stroke();
        // thin companion glow so the filament reads over the artwork
        ctx.globalAlpha = 0.24 * aLine;
        ctx.lineWidth = ctx.lineWidth * 3.2;
        ctx.strokeStyle = goldFirst ? 'rgba(255,180,60,1)' : 'rgba(0,170,225,1)';
        ctx.stroke();
        ctx.restore();
      }
    }

    // v2: soft "bio-ripple" — a thin ring that spreads from an orb when a pulse lands on it.
    // Deterministic (derived from the pulse phase, no state): age = seconds since the pulse wrapped.
    function drawRipple(node, age, env, tone) {
      if (age < 0 || age > RIPPLE_LIFE) return;
      if (node.lf <= 0.01 || node.a <= 0.02) return;
      var p = age / RIPPLE_LIFE;
      var ease = 1 - (1 - p) * (1 - p);                       // ease-out expansion
      var reach = node.r * 0.45 + RIPPLE_REACH * S;
      var rad = node.r + reach * ease;
      var lfRing = smoothstep(0.455, 0.545, (node.x - rad) / W);  // keep the left 45 % clear
      var al = env * node.lf * lfRing * (1 - p) * (1 - p) * 0.46;
      if (al < 0.015) return;
      ctx.save();
      ctx.shadowColor = rgba(tone, al * 0.9);
      ctx.shadowBlur = Math.max(2, 5 * S);
      ctx.strokeStyle = rgba(tone, al);
      ctx.lineWidth = Math.max(1, 1.5 * S * (1 - 0.4 * p));
      ctx.beginPath(); ctx.arc(node.x, node.y, rad, 0, TAU); ctx.stroke();
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = Math.max(0.8, 1.0 * S);
      ctx.beginPath(); ctx.arc(node.x, node.y, node.r + reach * ease * 0.70, 0, TAU); ctx.stroke();
      ctx.restore();
      lastRipples++;
    }

    function drawPulses(picked, t) {
      for (var k = 0; k < picked.length; k++) {
        var c = picked[k];
        if (c.env <= 0.15) continue;
        var pa = c.a, pb = c.b;
        var dm = Math.min(pa.p.depth, pb.p.depth);
        var goldFirst = c.h < 0.5;
        var tone1 = goldFirst ? '255,190,72' : '40,196,236';
        var rate1 = (0.16 + c.h * 0.10) * PULSE_SPEED_MULT;   // v2: +60 %
        var u1 = frac(t * rate1 + c.h * 5.3);
        drawPulse(pa, pb, c.env, u1, tone1, 4.4 + 2.2 * dm);
        drawRipple(pb, u1 / rate1, c.env, tone1);             // ring on the arrival node
        if (c.h > 0.55) {
          var tone2 = goldFirst ? '40,196,236' : '255,190,72';
          var rate2 = (0.10 + c.h * 0.05) * PULSE_SPEED_MULT; // v2: +60 %
          var u2 = frac(t * rate2 + c.h * 9.1);
          drawPulse(pb, pa, c.env * 0.8, u2, tone2, 3.0 + 1.5 * dm);
          drawRipple(pa, u2 / rate2, c.env * 0.8, tone2);
        }
      }
    }

    // v2: bio-sparkles — tiny gold / cyan glints with a soft halo and a 4-point star flare.
    // far = true draws the ones behind the orbs (depth < 0.55), false draws the ones in front.
    function drawSparkles(spItems, far) {
      for (var i = 0; i < spItems.length; i++) {
        var it = spItems[i];
        if ((it.p.depth < 0.55) !== far) continue;
        var x = it.x, y = it.y, r = it.r, a = it.a;
        if (a < 0.015) continue;
        if (x + r * 6 < 0 || x - r * 6 > W || y + r * 6 < 0 || y - r * 6 > H) continue;
        var pal = SPARKLE_PALETTES[it.p.pal];
        var g = ctx.createRadialGradient(x, y, 0, x, y, r * 4.6);
        g.addColorStop(0, rgba(pal.halo, 0.34 * a));
        g.addColorStop(0.45, rgba(pal.halo, 0.12 * a));
        g.addColorStop(1, rgba(pal.halo, 0));
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r * 4.6, 0, TAU); ctx.fill();
        var reach = r * (2.4 + 1.9 * it.tw);
        var sg = ctx.createRadialGradient(x, y, 0, x, y, reach);
        sg.addColorStop(0, rgba(pal.core, 0.95 * a));
        sg.addColorStop(0.35, rgba(pal.rgb, 0.62 * a));
        sg.addColorStop(1, rgba(pal.rgb, 0));
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.moveTo(x, y - reach);
        ctx.quadraticCurveTo(x, y, x + reach, y);
        ctx.quadraticCurveTo(x, y, x, y + reach);
        ctx.quadraticCurveTo(x, y, x - reach, y);
        ctx.quadraticCurveTo(x, y, x, y - reach);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = rgba(pal.core, 0.95 * a);
        ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
        lastSparkles++;
      }
    }

    function drawOrb(it, t) {
      var p = it.p, x = it.x, y = it.y, r = it.r, a = it.a;
      if (a < 0.012) return;
      if (x + r * 2 < 0 || x - r * 2 > W || y + r * 2 < 0 || y - r * 2 > H) return;
      var pal = PALETTES[p.pal];
      var g;

      // 0. soft aura
      g = ctx.createRadialGradient(x, y, r * 0.5, x, y, r * 1.95);
      g.addColorStop(0, rgba(pal.glow, 0.16 * a));
      g.addColorStop(0.55, rgba(pal.glow, 0.06 * a));
      g.addColorStop(1, rgba(pal.glow, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r * 1.95, 0, TAU); ctx.fill();

      // 1. glass body (light from top-right)
      g = ctx.createRadialGradient(x + r * 0.32, y - r * 0.34, r * 0.03, x - r * 0.04, y + r * 0.06, r * 1.10);
      g.addColorStop(0, rgba('255,255,255', 0.90 * a));
      g.addColorStop(0.20, rgba('255,255,255', 0.46 * a));
      g.addColorStop(0.50, rgba(pal.rgb, 0.10 * a));
      g.addColorStop(0.80, rgba(pal.rgb, 0.18 * a));
      g.addColorStop(1, rgba(pal.rgb, 0.34 * a));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();

      // 1b. inner crescent shade (bottom-left) for sphere volume
      g = ctx.createRadialGradient(x - r * 0.30, y - r * 0.30, r * 0.10, x - r * 0.24, y - r * 0.24, r * 1.42);
      g.addColorStop(0, rgba(pal.core, 0));
      g.addColorStop(0.62, rgba(pal.core, 0.05 * a));
      g.addColorStop(1, rgba(pal.core, 0.30 * a));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, r * 0.99, 0, TAU); ctx.fill();

      // 2. inner nucleosome core
      var cx = x - r * 0.04, cy = y + r * 0.05;
      g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 0.62);
      g.addColorStop(0, rgba(pal.core, 0.58 * a));
      g.addColorStop(0.45, rgba(pal.core, 0.26 * a));
      g.addColorStop(1, rgba(pal.core, 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.62, 0, TAU); ctx.fill();
      g = ctx.createRadialGradient(cx - r * 0.07, cy - r * 0.07, 0, cx, cy, r * 0.17);
      g.addColorStop(0, rgba('255,250,236', 0.80 * a));
      g.addColorStop(1, rgba('255,250,236', 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(cx, cy, r * 0.17, 0, TAU); ctx.fill();

      // 3. rim stroke with a faint coloured glow
      var rim = ctx.createLinearGradient(x + r * 0.72, y - r * 0.72, x - r * 0.72, y + r * 0.72);
      rim.addColorStop(0, rgba('255,255,255', 0.98 * a));
      rim.addColorStop(0.30, rgba(pal.rim, 0.92 * a));
      rim.addColorStop(0.70, rgba(pal.rim, 0.66 * a));
      rim.addColorStop(1, rgba(pal.rgb, 0.46 * a));
      ctx.save();
      ctx.shadowColor = rgba(pal.rgb, 0.60 * a);
      ctx.shadowBlur = Math.max(4, r * 0.40);
      ctx.strokeStyle = rim;
      ctx.lineWidth = Math.max(1.2, r * 0.06);
      ctx.beginPath();
      ctx.arc(x, y, r - ctx.lineWidth * 0.5, 0, TAU);
      ctx.stroke();
      ctx.restore();

      // 3b. inner bright rim (glass thickness)
      ctx.save();
      ctx.strokeStyle = rgba('255,255,255', 0.50 * a);
      ctx.lineWidth = Math.max(0.8, r * 0.03);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.88, 0, TAU);
      ctx.stroke();
      ctx.restore();

      // 4. specular highlight blob + arc (slowly rotates) + bounce light
      // v2: faster, wider glint — the blob now travels along the glass with the rotating arc
      var rot = p.spin * Math.sin(t * 0.46 + p.spinPhase);
      var glintAng = -0.838 + rot * 1.25;
      var gx = x + r * 0.538 * Math.cos(glintAng);
      var gy = y + r * 0.538 * Math.sin(glintAng);
      g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r * 0.36);
      g.addColorStop(0, rgba('255,255,255', 0.88 * a));
      g.addColorStop(0.45, rgba('255,255,255', 0.34 * a));
      g.addColorStop(1, rgba('255,255,255', 0));
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(gx, gy, r * 0.36, 0, TAU); ctx.fill();
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = rgba('255,255,255', 0.95 * a);
      ctx.lineWidth = Math.max(1.2, r * 0.09);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.76, -1.38 + rot, -0.86 + rot);
      ctx.stroke();
      ctx.strokeStyle = rgba(pal.rim, 0.60 * a);
      ctx.lineWidth = Math.max(1.0, r * 0.06);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.80, 2.12 + rot, 2.46 + rot);
      ctx.stroke();
      ctx.restore();
    }

    function render(t) {
      if (destroyed) return;
      // 1. Ken Burns breath on the background layer
      if (bgEl) {
        var ph = TAU * t / KEN_BURNS_PERIOD;
        var s = 1 + (KEN_BURNS_AMOUNT * 0.5) * (1 - Math.cos(ph));
        var tx = Math.sin(ph) * W * 0.006;
        var ty = -Math.sin(ph) * H * 0.003;
        bgEl.style.transform = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + s.toFixed(5) + ')';
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 4. light rays behind everything else
      drawRays(t);

      // sample particles
      var items = [];
      for (var i = 0; i < active.length; i++) items.push(sample(active[i], t));
      var spItems = [];
      for (var s = 0; s < activeSparkles.length; s++) spItems.push(sampleSparkle(activeSparkles[s], t));

      // 3. chromatin network — thin lines first, pulses after the orbs
      var picked = collectNetwork(items, t);
      drawLinks(picked);

      // 2a. far bio-sparkles (behind the orbs)
      lastSparkles = 0;
      drawSparkles(spItems, true);

      // 2. orbs, far to near
      for (var j = 0; j < items.length; j++) drawOrb(items[j], t);

      // 2b. near bio-sparkles (in front of the orbs)
      drawSparkles(spItems, false);

      // 3b. light pulses travelling along the links + bio-ripples on arrival
      drawPulses(picked, t);
    }

    function tick(stamp) {
      if (!running || destroyed) return;
      var dt = (stamp - lastStamp) / 1000;
      lastStamp = stamp;
      if (dt < 0) dt = 0;
      if (dt > 0.1) dt = 0.1;
      time += dt;
      render(time);
      rafId = global.requestAnimationFrame(tick);
    }
    function start() {
      if (running || destroyed) return;
      running = true;
      lastStamp = performance.now();
      rafId = global.requestAnimationFrame(tick);
    }
    function stop() {
      running = false;
      if (rafId) global.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    function sync() {
      if (destroyed) return;
      if (reduced) { stop(); render(STATIC_TIME); return; }
      if (onScreen && !document.hidden) start(); else stop();
    }

    function onMq() {
      reduced = mq.matches;
      sync();
    }
    function onVisibility() { sync(); }

    resize();
    reduced = options.forceReducedMotion === true || (mq ? mq.matches : false);

    if (mq) {
      if (mq.addEventListener) mq.addEventListener('change', onMq);
      else if (mq.addListener) mq.addListener(onMq);
    }
    document.addEventListener('visibilitychange', onVisibility);

    if (global.ResizeObserver) {
      ro = new ResizeObserver(function () { resize(); render(time); });
      ro.observe(root);
    } else {
      global.addEventListener('resize', function () { resize(); render(time); });
    }
    if (global.IntersectionObserver) {
      io = new IntersectionObserver(function (entries) {
        onScreen = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.02 });
      io.observe(root);
    }

    if (options.autoplay === false) {
      render(time);
    } else {
      sync();
    }

    return {
      play: function () { if (!destroyed) start(); },
      pause: stop,
      isPlaying: function () { return running; },
      getTime: function () { return time; },
      renderAt: function (t) { time = t; render(t); },
      resize: function () { resize(); render(time); },
      getMetrics: function () {
        return {
          width: W, height: H, dpr: dpr, scale: S, mobile: mobile,
          particles: active.length, sparkles: activeSparkles.length, beams: beams.length,
          links: lastLinks, pulses: lastPulses, ripples: lastRipples, sparklesDrawn: lastSparkles,
          reducedMotion: reduced, running: running, time: time
        };
      },
      destroy: function () {
        destroyed = true;
        stop();
        if (mq) {
          if (mq.removeEventListener) mq.removeEventListener('change', onMq);
          else if (mq.removeListener) mq.removeListener(onMq);
        }
        document.removeEventListener('visibilitychange', onVisibility);
        if (ro) ro.disconnect();
        if (io) io.disconnect();
      }
    };
  }

  global.GoldenMotion = {
    create: create, KEN_BURNS_PERIOD: KEN_BURNS_PERIOD, KEN_BURNS_AMOUNT: KEN_BURNS_AMOUNT,
    MAX_ORBS: MAX_ORBS, MAX_SPARKLES: MAX_SPARKLES, MAX_LINKS: MAX_LINKS
  };
})(window);


  // -------------------------------------------------------------------------
  // Live-page adapter — mount on epitune.github.io/index.html
  // -------------------------------------------------------------------------
  var SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';
  var STYLE_ID = 'epitune-golden-motion-style';

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = MODULE_CSS;
    document.head.appendChild(st);
  }

  function resolveBgUrl() {
    var cfg = window.EPITUNE_GOLDEN_MOTION;
    if (cfg && cfg.bgUrl) return cfg.bgUrl;
    if (SCRIPT_SRC) {
      try { return new URL('assets/bg-2-golden-morning.png', SCRIPT_SRC).href; } catch (e) {}
    }
    return 'assets/bg-2-golden-morning.png';
  }

  function mount() {
    if (window.__epituneGoldenMotion) return;
    var oldCanvas = document.getElementById('chromatinHeroCanvas');
    if (!oldCanvas) return;
    var hero = oldCanvas.closest('section');
    if (!hero) return;

    injectStyle();

    // 1) hide the old dark canvas
    oldCanvas.style.display = 'none';

    // 2) background layer (first child of the hero) + 3) motion canvas
    var bg = document.createElement('div');
    bg.className = 'gm-bg';
    bg.setAttribute('aria-hidden', 'true');
    var bgImg = document.createElement('div');
    bgImg.className = 'gm-bg-img';
    bg.appendChild(bgImg);
    hero.insertBefore(bg, hero.firstChild);

    var canvas = document.createElement('canvas');
    canvas.className = 'gm-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    hero.insertBefore(canvas, bg.nextSibling);

    // 4) the old dark gradient overlay becomes the light veil (now above the canvas)
    var overlay = hero.querySelector(':scope > div.absolute.inset-0');
    if (overlay) {
      overlay.className = 'gm-veil';
      overlay.style.background = '';
    }

    // 5) light-theme hooks (classes -> CSS in MODULE_CSS)
    hero.classList.add('gm-light');
    var header = document.getElementById('mainHeader');
    if (header) header.classList.add('gm-light-header');

    var eyebrow = hero.querySelector('[data-i18n="heroEyebrow"]');
    if (eyebrow && eyebrow.parentElement) eyebrow.parentElement.classList.add('gm-eyebrow');

    var btnMap = [
      ['heroBtnScience', 'gm-btn-science'],
      ['heroBtnPipeline', 'gm-btn-pipeline'],
      ['heroBtnNow', 'gm-btn-now']
    ];
    for (var i = 0; i < btnMap.length; i++) {
      var el = hero.querySelector('[data-i18n="' + btnMap[i][0] + '"]');
      if (el) { var a = el.closest('a'); if (a) a.classList.add(btnMap[i][1]); }
    }

    var cue = hero.querySelector('a[data-scroll="company"]');
    if (cue) cue.classList.add('gm-scroll-cue');

    // 6) EPIGEN NOW without the "00. " prefix (re-applied after every language switch)
    var nowLabel = header ? header.querySelector('[data-i18n="navEpiGenNow"]') : null;
    if (nowLabel) {
      var fixNow = function () {
        var t = nowLabel.textContent;
        var nt = t.replace(/^\s*00\.\s*/, '');
        if (nt !== t) nowLabel.textContent = nt;
      };
      fixNow();
      if (window.MutationObserver) {
        new MutationObserver(fixNow).observe(nowLabel, { childList: true, characterData: true, subtree: true });
      }
    }

    // 7) start the motion engine
    var cfg = window.EPITUNE_GOLDEN_MOTION || {};
    var opts = { bgEl: bgImg, canvas: canvas, bgUrl: resolveBgUrl() };
    if (cfg.autoplay === false) opts.autoplay = false;
    window.__epituneGoldenMotion = window.GoldenMotion.create(hero, opts);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
