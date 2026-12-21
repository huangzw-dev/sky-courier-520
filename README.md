# Sky Courier 520 3D — Low-Poly Love-Letter Flight

A true-3D flight game in one self-contained `index.html` (no CDN, no assets,
plays offline). Fly a little red courier plane in chase view over a low-poly
village, lake, patchwork fields, pine trees, drifting clouds and snow-capped
mountains. Thread **10 glowing rings** on a delivery course before the fuel
runs dry, grab golden stars for fuel, and bring the love letter home — 520.

## Play

- Open `index.html` in a desktop browser, or run `node main.ts` (Node 22+)
  and visit <http://localhost:5200>.
- **←/→ or A/D** bank and turn · **↑/↓** climb / dive · **W/S** throttle ·
  **Shift** boost · mouse/touch drag steers · **P** pause · **R** restart.

## What's inside

- Real 3D world geometry projected through a chase camera with depth sorting:
  90 houses with prism roofs, 260 pines, a lake with shoreline, fields,
  runway, clouds and a mountain ring.
- Full flight HUD: speed (km/h), altitude (m), heading, compass tape,
  minimap with course and plane arrow, fuel gauge, ring counter and timer.
- Mission structure: 10-ring course (next ring pulses gold with a marker),
  fuel management with star pickups, runway landing, crash handling, and an
  S/A/B/C delivery rating with best result saved in `localStorage`.
- Menu scenic orbit, pause, restart, touch throttle buttons, speed lines on
  boost, and a letter strapped behind the canopy.

## Screenshots

See `screenshots/` — capture the menu orbit, mid-course ring threading with
HUD, and the S-rank delivery screen from a real run before submitting.

## Competition

Entry for [Make the best flight game](https://make.fun/bounty/best-flight-game-20261220-1200) on make.fun.

[![make.fun](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/huangzw-dev/sky-courier-520/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/huangzw-dev/sky-courier-520/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200)
