// Layered SVG destination scenes (no image requests). Each returns <g> layers: far, mid, near for parallax.
const pal = {
  maldives: ['#2cc4c8', '#0b4a5a', '#ffe9b8'], santorini: ['#bfe0f5', '#2f6fa8', '#fff6e0'], kyoto: ['#f6c9d0', '#7a3550', '#ffe9ef'],
  marrakech: ['#f2a96a', '#7a2f1c', '#ffe2b0'], patagonia: ['#b7cde0', '#243445', '#ffffff'], bali: ['#bfe3a0', '#1d4f38', '#fff3c0'],
  serengeti: ['#f6c46a', '#7a4a14', '#fff0b8'], amalfi: ['#ffd9a0', '#2a6f95', '#fff5dc'],
};
const motif = {
  maldives: () => ['<circle cx="300" cy="90" r="30" fill="#fff" opacity=".6"/>',
    '<path d="M0 190h400v110H0z" fill="#0f6c7a"/><path d="M0 200q50-8 100 0t100 0 100 0 100 0v100H0z" fill="#1798a3" opacity=".8"/>',
    '<g fill="#5a3a22"><rect x="90" y="176" width="5" height="26"/><rect x="150" y="176" width="5" height="26"/><rect x="70" y="172" width="110" height="7"/></g><path d="M78 172l47-30 47 30z" fill="#c9a06a"/><rect x="108" y="150" width="34" height="22" fill="#f4e7d0"/><path d="M300 210c0-40 6-70 14-96" stroke="#4a2d1a" stroke-width="5" fill="none"/><g fill="#2d7a3e"><path d="M314 114c-30-20-58-8-70 6 30-8 52 0 70-6z"/><path d="M314 114c26-22 56-14 70 0-30-4-52 2-70 0z"/><path d="M314 114c-8-34 8-52 20-62-4 28-10 44-20 62z"/></g>'],
  santorini: () => ['<circle cx="70" cy="80" r="28" fill="#fff" opacity=".7"/>',
    '<path d="M0 170q60-30 120-10t130 0 150-20v160H0z" fill="#f3efe6"/><path d="M0 220h400v80H0z" fill="#2f6fa8"/>',
    '<g fill="#fff"><rect x="40" y="150" width="80" height="60"/><rect x="150" y="165" width="60" height="45"/><rect x="250" y="140" width="90" height="70"/></g><path d="M52 150a28 28 0 0156 0z" fill="#2d63b8"/><path d="M262 140a33 33 0 0166 0z" fill="#2d63b8"/><rect x="164" y="182" width="14" height="28" fill="#2d63b8"/><rect x="60" y="172" width="12" height="20" fill="#7aa7d8"/>'],
  kyoto: () => ['<circle cx="300" cy="90" r="36" fill="#fff" opacity=".7"/><path d="M0 200l70-70 60 50 80-90 90 100 100-60v170H0z" fill="#8a4a64" opacity=".55"/>',
    '<g fill="#f7b6c4" opacity=".9"><circle cx="70" cy="140" r="26"/><circle cx="96" cy="124" r="22"/><circle cx="48" cy="126" r="18"/></g><rect x="68" y="160" width="6" height="60" fill="#4a2a30"/>',
    '<g fill="#c8372d"><rect x="190" y="130" width="10" height="100"/><rect x="262" y="130" width="10" height="100"/><path d="M168 124h126l-10 14H178z"/><rect x="186" y="150" width="90" height="8"/></g><path d="M0 235q100-20 200 0t200 0v65H0z" fill="#3a1d2c"/>'],
  marrakech: () => ['<circle cx="310" cy="96" r="34" fill="#fff4d0" opacity=".85"/>',
    '<path d="M0 210q80-40 160-10t160 0 80-20v120H0z" fill="#c4713f"/>',
    '<rect x="60" y="100" width="46" height="120" fill="#b8482a"/><rect x="54" y="92" width="58" height="12" fill="#8c2f1a"/><circle cx="83" cy="84" r="9" fill="#e0b24a"/><g fill="#2a1410"><path d="M150 220v-50a34 34 0 0168 0v50z"/></g><path d="M158 220v-46a26 26 0 0152 0v46z" fill="#e9a35c"/><path d="M300 224c0-40 4-64 10-86" stroke="#4a2d1a" stroke-width="5" fill="none"/><g fill="#2f6b3a"><path d="M310 138c-24-14-44-6-54 6 24-6 42 0 54-6z"/><path d="M310 138c20-16 44-8 54 4-24-4-40 0-54-4z"/><path d="M310 138c-6-26 6-40 16-48-2 22-8 34-16 48z"/></g>'],
  patagonia: () => ['<circle cx="320" cy="80" r="26" fill="#fff" opacity=".6"/><path d="M0 220l60-100 40 50 50-90 60 100 50-60 70 110 70-80v100H0z" fill="#5d7488"/>',
    '<path d="M0 230l80-120 40 50 60-110 70 130 60-70 90 120v70H0z" fill="#33475a"/><path d="M140 52l22 34-14-6-8 12-10-14 10-4z" fill="#fff"/><path d="M60 110l16 26-10-4-6 8-8-10 8-2z" fill="#fff"/>',
    '<path d="M0 250h400v50H0z" fill="#1d3b52"/><path d="M0 252q50-6 100 0t100 0 100 0 100 0" stroke="#7fb4cf" stroke-width="2" fill="none"/>'],
  bali: () => ['<circle cx="90" cy="86" r="30" fill="#fff8d0" opacity=".85"/>',
    '<path d="M0 180q100-40 200-10t200-20v150H0z" fill="#3f8a4d"/><path d="M0 210q100-30 200-6t200-14v110H0z" fill="#2c6e3d"/><path d="M0 240q100-24 200-4t200-10v70H0z" fill="#1d5530"/>',
    '<g fill="#6b6f74"><path d="M270 214v-70l10-6v-14h8v14l10 6v70z"/><path d="M330 214v-70l10-6v-14h8v14l10 6v70z"/></g><path d="M300 214v-52h26v52z" fill="#1d2a22"/><path d="M60 230c0-40 4-60 10-80" stroke="#4a2d1a" stroke-width="5" fill="none"/><g fill="#1f6a35"><path d="M70 150c-24-14-44-6-54 6 24-6 42 0 54-6z"/><path d="M70 150c20-16 44-8 54 4-24-4-40 0-54-4z"/></g>'],
  serengeti: () => ['<circle cx="200" cy="170" r="64" fill="#fff0b0" opacity=".9"/><circle cx="200" cy="170" r="90" fill="#ffe08a" opacity=".25"/>',
    '<path d="M0 220q100-14 200-4t200-10v94H0z" fill="#b8892f"/>',
    '<g fill="#2a1f10"><path d="M92 240v-70"/><path d="M92 240l-2-70h5z"/><ellipse cx="92" cy="156" rx="48" ry="10"/><path d="M300 240l-2-56h5z"/><ellipse cx="300" cy="170" rx="38" ry="8"/></g><path d="M0 260q100-12 200 0t200-6v46H0z" fill="#6b4a14"/><g fill="#1b1308"><path d="M150 252v-24l4-14 3 14v24z"/><path d="M176 252v-20l3-12 3 12v20z"/></g>'],
  amalfi: () => ['<circle cx="320" cy="84" r="30" fill="#fff" opacity=".7"/>',
    '<path d="M0 150q100-40 200 0t200-10v170H0z" fill="#c9a06a"/>',
    '<g><rect x="30" y="140" width="50" height="60" fill="#f2c14e"/><rect x="86" y="120" width="44" height="80" fill="#e8734a"/><rect x="136" y="150" width="52" height="50" fill="#f6e2b0"/><rect x="196" y="130" width="48" height="70" fill="#d9567a"/><rect x="250" y="148" width="56" height="52" fill="#f2c14e"/><rect x="312" y="126" width="46" height="74" fill="#f6e2b0"/></g><g fill="#7a2f1c"><path d="M30 140l25-16 25 16z"/><path d="M86 120l22-14 22 14z"/><path d="M196 130l24-14 24 14z"/><path d="M312 126l23-14 23 14z"/></g><path d="M0 208h400v92H0z" fill="#2a6f95"/><path d="M0 214q50-8 100 0t100 0 100 0 100 0" stroke="#8ec5df" stroke-width="2" fill="none"/><path d="M250 244l28-8 28 8-10 10h-36z" fill="#fff"/>'],
};
export function sceneSvg(dest, k = 0, parallax = false, uid = '') {
  const [a, b] = pal[dest]; const m = motif[dest](); const id = 'sc' + dest + k + uid;
  const L = (n, inner, f) => `<g class="ly" ${parallax ? `style="--f:${f}"` : ''}>${inner}</g>`;
  return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${b}"/><stop offset=".6" stop-color="${a}"/><stop offset="1" stop-color="${pal[dest][2]}"/></linearGradient></defs>
  <rect width="400" height="300" fill="url(#${id})"/>${L(0, m[0], 4)}${L(1, m[1], 10)}${L(2, m[2] || '', 20)}</svg>`;
}
