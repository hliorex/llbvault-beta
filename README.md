# LawVault v8 (beta) — LLB Class Knowledge Library

v8 is a **beta** redesign of the public site, kept separate from the
v5 stable release. It adapts the cinematic scroll-film flow of the
NAÏADE reference design (one continuous scroll-driven camera move,
ivory chapter cards, chapter rail, outro, closing sheet, huge footer
wordmark) to LawVault, rebuilt from scratch in vanilla HTML/CSS/JS —
no React, no Tailwind, no build step, no CDN except Google Fonts.

Everything underneath is unchanged from v5: the Google Sheet database
(read via gviz with local JSON fallback), the admin panel, search,
themes (dark/light, accent colours, festival auto-themes), and the
PWA. `admin.html`, `admin.js`, `admin.css`, `search.js`, `data/*.json`,
`apps-script/`, `bot/`, `worker/`, `SHEET_MODEL.md`, `ROLLBACK.md`
and `manifest.webmanifest` are byte-identical to v5.

## The flow

1. **Preloader** — LAWVAULT wordmark with a thin progress line, lifts
   like a curtain when the hero frame is ready (2.5s hard cap, first
   visit of the session only, with a CSS failsafe).
2. **Pinned stage** (~650svh desktop, ~550svh phones) — scrolling
   drives a damped camera over four keyframe images of the library:
   wide shot → shelves → scales → open book → fast rewind to the wide
   shot. Hero copy blurs away in stagger as the camera moves.
3. **Ivory chapter cards** — Semester Notes, Case Law Library, Exam
   Preparation slide in from alternating edges (bottom sheets on
   phones) while the film narrows so the imagery stays in view.
4. **Chapter rail** — thin right-edge rail ticking off each stop
   (desktop only).
5. **Outro** — "Every note. / One vault." rises from masks over the
   rewound wide shot.
6. **Closing sheet** — an ivory sheet with rounded shoulders rises
   over the last frame holding all the real sections (Today's Notes,
   Latest Updates, Browse by Semester, Case Laws, Papers, Exam
   Preparation, Pending, Contact), rendered by the unchanged v5
   `app.js` into the same element IDs.
7. **Footer** — ink footer with a huge fit-to-width LAWVAULT wordmark.

Type: Bodoni Moda (display), Albert Sans (text), Martian Mono
(labels), with strong system fallbacks. Palette: near-black ink,
ivory/bone, and the existing theme accent (emerald by default) —
accent and festival switching re-tint the glows, rail, cards and
sheet live.

## Device-based optimisation

Capability is detected before first paint (inline script in
`index.html`, mirrored by `detectTier()` in `assets/js/stage.js`)
from `prefers-reduced-motion`, `navigator.hardwareConcurrency`,
`navigator.deviceMemory`, pointer type, screen width, and
`navigator.connection` (data saver / effective type):

- **high** (capable desktops) — full film, blur reveals, film grain,
  glint sweeps, full-size keyframes.
- **medium** (most phones, modest desktops) — full flow, no
  blur/grain/glint, snappier playhead damping, responsive keyframes.
- **low** (older phones, weak desktops, data saver, slow
  connections) — no pinned film: static hero, chapter cards as normal
  stacked sections, normal document scroll, lazy images.
- **reduced** (`prefers-reduced-motion`) — static hero, no camera
  move, instant reveals.

The rAF loop pauses when the stage is offscreen or the tab is hidden.
Content is fully visible with JavaScript disabled. All paths are
relative, so the beta can be served from a subpath or its own repo.

## Public face

Demo-labelled entries and configuration placeholder text are filtered
out before rendering (small `publicFace()` addition in `app.js`), so
the beta shows only real content with graceful empty states. No
statistics, prices, citations or testimonials are invented anywhere.

## Files changed vs v5

- Changed: `index.html`, `assets/css/style.css`, `sw.js`
  (cache `lawvault-v8-beta`), `README.md`, `assets/js/app.js`
  (one copy line + the `publicFace()` sanitizer, ~29 lines).
- Added: `assets/js/stage.js`, `assets/img/keyframe-*.webp`
  (4 keyframes + small variants).
- Everything else byte-identical to v5.

## Status

Beta. The v5 stable release remains the live site until this design
is approved for promotion. Rollback is simply not promoting it.
