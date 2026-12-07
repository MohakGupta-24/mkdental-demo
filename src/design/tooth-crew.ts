// Three tiny dental assistants who look after the hero tooth.
// Drawn in the tooth SVG's own coordinates (viewBox 0 0 420 470), so they tilt and scale with it.
// Every figure is drawn with its feet at (0, 0) and is about 52 units tall.

type Person = {
  gown: string; gownShade: string; cap: string; skin: string;
  eyes?: 'happy' | 'dots';
  leftArm?: string; rightArm?: string; // extra markup inside each arm group (tools)
  armClassL?: string; armClassR?: string;
};

const ink = '#1d2738';

function person(p: Person) {
  const eyes = p.eyes === 'happy'
    ? `<path d="M-4.6-44.6q1.4-1.6 2.8 0M1.8-44.6q1.4-1.6 2.8 0" fill="none" stroke="${ink}" stroke-width="1.2" stroke-linecap="round"/>`
    : `<g class="crew-blink"><circle cx="-3.1" cy="-44.4" r="1.15" fill="${ink}"/><circle cx="3.1" cy="-44.4" r="1.15" fill="${ink}"/></g>`;
  return `
    <ellipse cx="0" cy="0.4" rx="9" ry="1.8" fill="#0e1a2e" opacity=".18"/>
    <rect x="-5.2" y="-15" width="4.2" height="13.5" rx="2" fill="${p.gownShade}"/>
    <rect x="1" y="-15" width="4.2" height="13.5" rx="2" fill="${p.gownShade}"/>
    <path d="M-7.6-1.2c0-2.2 1.6-3 3.5-3s2.6.9 2.6 3Z M1.5-1.2c0-2.1.8-3 2.6-3s3.5.8 3.5 3Z" fill="#2a3650"/>
    <g class="crew-arm ${p.armClassL ?? ''}" style="transform-origin:-6.5px -31px">
      <path d="M-6.5-31 -11.5-21" stroke="${p.gownShade}" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="-11.8" cy="-20.3" r="2.3" fill="${p.skin}"/>
      ${p.leftArm ?? ''}
    </g>
    <path d="M-9.4-14.2c-.6-9 .4-15.6 3-19.4h12.8c2.6 3.8 3.6 10.4 3 19.4Z" fill="${p.gown}"/>
    <path d="M-3.4-33.6 0-28.8l3.4-4.8" fill="none" stroke="${p.gownShade}" stroke-width="1.3" stroke-linejoin="round"/>
    <rect x="-6.4" y="-25" width="4.2" height="3.4" rx=".9" fill="${p.gownShade}" opacity=".55"/>
    <g class="crew-arm ${p.armClassR ?? ''}" style="transform-origin:6.5px -31px">
      <path d="M6.5-31 11.5-21" stroke="${p.gownShade}" stroke-width="4.4" stroke-linecap="round"/>
      <circle cx="11.8" cy="-20.3" r="2.3" fill="${p.skin}"/>
      ${p.rightArm ?? ''}
    </g>
    <circle cx="0" cy="-42" r="8.6" fill="${p.skin}"/>
    <path d="M-9.1-42.8c-.3-6.8 3.6-10.6 9.1-10.6s9.4 3.8 9.1 10.6c-2.8-1.6-5.8-2.2-9.1-2.2s-6.3.6-9.1 2.2Z" fill="${p.cap}"/>
    <circle cx="-3" cy="-49.2" r=".8" fill="#fff" opacity=".7"/><circle cx="2.6" cy="-50" r=".8" fill="#fff" opacity=".7"/><circle cx="5.4" cy="-46.8" r=".8" fill="#fff" opacity=".7"/>
    <rect x="-6.8" y="-41.6" width="13.6" height="7.2" rx="3.2" fill="#eef7ff"/>
    <path d="M-6.6-40.2-8.4-42M6.6-40.2 8.4-42" stroke="#eef7ff" stroke-width=".9" stroke-linecap="round"/>
    <path d="M-4.2-38.8h8.4M-4.2-36.9h8.4" stroke="#c9dbef" stroke-width=".7"/>
    ${eyes}`;
}

// Big toothbrush, held in the right hand, scrubbing down the slope towards the centre.
const toothbrush = `
  <g transform="translate(11.8 -20.3) rotate(-52)">
    <rect x="-2.2" y="-6" width="4.4" height="40" rx="2.2" fill="#f2d18b"/>
    <rect x="-1.2" y="-4" width="2.4" height="14" rx="1.2" fill="#fff" opacity=".55"/>
    <rect x="-3" y="32" width="6" height="12" rx="1.6" fill="#7fb0e6"/>
    <path d="M-3 34.5h-4.5M-3 37.5h-4.5M-3 40.5h-4.5M-3 43h-4" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;

// Spray bottle in the right hand, nozzle pointing out over the cusp.
const sprayBottle = `
  <g transform="translate(11.8 -20.3)">
    <rect x="-2.6" y="-1" width="7.6" height="10.5" rx="2" fill="#8ec5f2"/>
    <rect x="-1.4" y="2" width="5.2" height="5" rx="1" fill="#fff" opacity=".6"/>
    <path d="M-1.8-1v-3.2h6.2l3.4 1.6-1 1.6H3V-1Z" fill="#f2d18b"/>
  </g>`;

// Squeegee for the window-washer on the gondola, held up in the left hand.
const squeegee = `
  <g transform="translate(-11.8 -20.3) rotate(-24)">
    <rect x="-1.1" y="-17" width="2.2" height="17" rx="1.1" fill="#f2d18b"/>
    <rect x="-7.5" y="-20" width="15" height="3.4" rx="1.4" fill="#4f6a94"/>
    <rect x="-7" y="-20.8" width="14" height="1.2" rx=".6" fill="#2f3d57"/>
  </g>`;

const bubbles = (cx: number, cy: number) => [0, 1, 2, 3, 4].map(i =>
  `<circle class="crew-bubble" style="animation-delay:${(i * 0.32).toFixed(2)}s" cx="${cx + (i % 3) * 5 - 5}" cy="${cy - (i % 2) * 3}" r="${2.4 + (i % 3) * 0.9}" fill="#fff" stroke="#cfe2f7" stroke-width=".6"/>`).join('');

const sparkle = (x: number, y: number, s: number, delay: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="crew-sparkle" style="animation-delay:${delay}s" d="M0-5 1.2-1.2 5 0 1.2 1.2 0 5-1.2 1.2-5 0-1.2-1.2Z" fill="#fff"/></g>`;

export const toothCrew = `
<svg class="tooth-crew-layer" viewBox="0 0 420 470" aria-hidden="true" focusable="false"><g class="tooth-crew">
  <!-- 1. Brusher on the left cusp -->
  <g class="crew-drop"><g transform="translate(124 61) scale(1.45)">
    <g class="crew-bob">
      ${person({ gown: '#7fd6c4', gownShade: '#55b8a5', cap: '#4aa893', skin: '#c98b62', eyes: 'happy', rightArm: toothbrush, armClassR: 'crew-brush' })}
    </g>
  </g>
  <g>${bubbles(186, 70)}</g></g>

  <!-- 2. Polisher on the right cusp, spraying outwards -->
  <g class="crew-drop"><g transform="translate(288 60) scale(1.45)">
    <g class="crew-bob crew-bob-late">
      ${person({ gown: '#c6b6f6', gownShade: '#9f8be3', cap: '#8a74d6', skin: '#e0a985', rightArm: sprayBottle, armClassR: 'crew-squeeze' })}
    </g>
    <g class="crew-mist">
      <circle cx="26" cy="-25" r="2.2" fill="#fff" opacity=".85"/>
      <circle cx="31" cy="-27.5" r="2.8" fill="#fff" opacity=".7"/>
      <circle cx="30" cy="-21.5" r="1.8" fill="#fff" opacity=".7"/>
      <circle cx="36" cy="-24.5" r="2.4" fill="#fff" opacity=".55"/>
    </g>
  </g>
  ${sparkle(352, 30, 1.2, 0.2)}${sparkle(344, 84, 0.8, 1.1)}</g>

  <!-- 3. Window-washer on a little gondola across the front of the tooth -->
  <g class="crew-drop"><g class="crew-gondola" style="transform-origin:208px 82px">
    <path d="M178 84V190M238 84V190" stroke="#e8eef8" stroke-width="1.2" stroke-dasharray="2.5 2"/>
    <circle cx="178" cy="84" r="2" fill="#f2d18b"/><circle cx="238" cy="84" r="2" fill="#f2d18b"/>
    <path d="M178 190 186 197M238 190 230 197" stroke="#e8eef8" stroke-width="1.2"/>
    <rect x="170" y="196" width="76" height="6" rx="3" fill="#f2d18b"/>
    <rect x="170" y="196" width="76" height="2" rx="1" fill="#fff" opacity=".5"/>
    <g transform="translate(226 196)">
      <path d="M-6-9h12l-1.6 9h-8.8Z" fill="#7fb0e6"/>
      <ellipse cx="0" cy="-9" rx="6" ry="1.6" fill="#cfe5fb"/>
      <circle cx="-2" cy="-11" r="1.8" fill="#fff"/><circle cx="1.6" cy="-12" r="2.2" fill="#fff"/>
    </g>
    <g transform="translate(196 196) scale(1.3)">
      <g class="crew-bob crew-bob-fast">
        ${person({ gown: '#8ec5f2', gownShade: '#5f9fd6', cap: '#4d8bc6', skin: '#a8704b', leftArm: squeegee, armClassL: 'crew-wipe' })}
      </g>
    </g>
  </g></g>
  ${sparkle(170, 132, 1, 0.6)}${sparkle(204, 112, 0.7, 1.5)}${sparkle(246, 140, 0.9, 2.2)}
</g></svg>`;
