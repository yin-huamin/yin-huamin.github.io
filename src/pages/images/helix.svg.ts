// Static artwork. Reuse one turn of the helix, with lighter dots on the far side.
import type { APIRoute } from 'astro';

const turn = 360;
const radius = 71;
const angle = (x: number) => 2 * Math.PI * x / turn;
const round = (n: number) => Number(n.toFixed(1));

// Vary the width and density of the dotted ribbon as it turns towards the viewer.
function strand() {
  const paths = [];
  for (let row = -5; row <= 5; row++) {
    const points = [];
    for (let x = -turn / 4; x <= turn / 4; x += 5) {
      const t = angle(x);
      const depth = Math.cos(t);
      const y = radius * Math.sin(t) + row * (1.6 + 1.1 * depth);
      points.push(`${round(x - row * 2.8 * depth)},${round(y)}`);
    }
    const weight = 1 - Math.abs(row) / 16;
    paths.push(`<path d="M${points.join(' ')}" stroke-width="${round(3.1 * weight)}"
      opacity="${weight}" stroke-dasharray=".1 4" stroke-dashoffset="${row % 2 * 2}"/>`);
  }
  return paths.join('');
}

function rungs() {
  const lines = [];
  for (let i = -6; i <= 6; i++) {
    const x = i * turn / 28;
    const y = round(radius * Math.cos(angle(x)) - 5);
    lines.push(`<g transform="translate(${round(x)}) rotate(4)">
      <path d="M0 ${-y}V-2M0 2V${y}" stroke="#f79494" stroke-width="1.8" />
      <circle cy="${-y}" r="3.2"/><circle cy="${y}" r="3.2"/>
    </g>`);
  }
  return lines.join('');
}

export const GET: APIRoute = () => {
  const pieces = [-2, -1, 0, 1, 2].map(i => {
    const x = i * turn / 2;
    return `<use href="#strand" x="${x}" stroke="#ff9698"/>
      <use href="#pairs" x="${x + turn / 4}"/>
      <use href="#strand" transform="translate(${x}) scale(1 -1)" stroke="url(#coral)" />`;
  });

  return new Response(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 460">
    <defs>
      <radialGradient id="fade">
        <stop offset=".69" stop-color="white"/>
        <stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="coral">
        <stop stop-color="#fa898c"/>
        <stop offset=".52" stop-color="#f32e37"/>
        <stop offset="1" stop-color="#fc8486"/>
      </linearGradient>
      <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill="#d9babb"/>
      </pattern>
      <mask id="edge"><rect width="600" height="460" fill="url(#fade)"/></mask>
      <g id="strand" fill="none" stroke-linecap="round">${strand()}</g>
      <g id="pairs" fill="#f76a6f">${rungs()}</g>
      <g id="point" fill="#ff7173">
        <circle r="9" opacity=".16"/><circle r="4"/>
      </g>
      <path id="plus" stroke="#ff7878" stroke-width="1.7" d="M-5 0h10M0-5v10"/>
    </defs>
    <g mask="url(#edge)">
      <rect width="600" height="460" fill="url(#dots)" opacity=".66"/>
      <g stroke="#ffa7a7" stroke-width="1" fill="none">
        <path d="M50 114 113 176 184 125 139 55 113 176 204 209M408 326 475 364 533 280 472 252 408 326 397 415M475 364 472 252"/>
      </g>
      <g transform="translate(300 230) rotate(-29)">${pieces.join('')}</g>
    </g>
    <g fill="#ee6266">
      <circle cx="145" cy="228" r="2.4"/><circle cx="176" cy="116" r="1.6"/>
      <circle cx="229" cy="83" r="1.5"/><circle cx="196" cy="362" r="3"/>
      <circle cx="363" cy="347" r="1.6"/><circle cx="392" cy="371" r="2"/>
      <circle cx="515" cy="247" r="2"/><circle cx="97" cy="167" r="1.8"/>
    </g>
    <use href="#point" x="113" y="176"/><use href="#point" x="475" y="364"/>
    <use href="#point" x="472" y="252"/>
    <g fill="#ff8989">
      <circle cx="184" cy="125" r="3"/><circle cx="408" cy="326" r="3.5"/>
      <circle cx="242" cy="72" r="3"/><circle cx="375" cy="389" r="3"/>
      <circle cx="533" cy="280" r="2.8"/><circle cx="92" cy="255" r="2.5"/>
    </g>
    <use href="#plus" x="291" y="109"/><use href="#plus" x="305" y="363"/>
    <use href="#plus" x="531" y="211"/><use href="#plus" x="165" y="85"/>
  </svg>`, { headers: { 'Content-Type': 'image/svg+xml' } });
};
