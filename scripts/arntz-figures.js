// Generates the Arntz/Isotype-style figure SVGs in assets/arntz/ (design 2026-12-04, bead moloch-3sz).
// Run: node scripts/arntz-figures.js   (PNG marks are rendered separately with Playwright; see projects/2601-collective-action-explainer/design/).
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'assets', 'arntz');
fs.mkdirSync(out, { recursive: true });

const INK = '#171510';
const OCHRE = '#d6a12b';
const MAN = '<rect x="6" y="2" width="12" height="5" rx="1.5"/><rect x="6" y="6" width="16" height="2"/><rect x="7.5" y="9" width="9" height="9" rx="3"/><rect x="7" y="20" width="10" height="22"/><rect x="2.8" y="20" width="3.4" height="20" rx="1"/><rect x="17.8" y="20" width="3.4" height="20" rx="1"/><rect x="7" y="42.8" width="4.6" height="17.2"/><rect x="12.4" y="42.8" width="4.6" height="17.2"/>';
const WOMAN = '<circle cx="6.6" cy="10.5" r="2.7"/><rect x="7.2" y="5.5" width="10" height="7" rx="3.5"/><rect x="7.5" y="8.5" width="9" height="9.5" rx="4"/><rect x="7.6" y="20" width="8.8" height="13"/><path d="M7.6 33.6h8.8l2.6 13.4H5z"/><rect x="2.8" y="20" width="3.4" height="20" rx="1"/><rect x="17.8" y="20" width="3.4" height="20" rx="1"/><rect x="8.4" y="47.6" width="3" height="12.4"/><rect x="12.6" y="47.6" width="3" height="12.4"/>';
const BUST = '<rect x="4" y="2" width="14" height="6" rx="2"/><rect x="4" y="7" width="19" height="2.4"/><rect x="5.5" y="10.5" width="11" height="10" rx="3.5"/>';
const defs = `<defs><symbol id="m" viewBox="0 0 24 60">${MAN}</symbol><symbol id="w" viewBox="0 0 24 60">${WOMAN}</symbol></defs>`;
const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${w} ${h}"${label ? ` role="img" aria-label="${label}"` : ''}>${defs}${body}</svg>\n`;
const use = (id, x, y, w, h) => `<use href="#${id}" xlink:href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const write = (name, s) => fs.writeFileSync(path.join(out, name), s);

// Hero: five figures standing apart (the trap).
write('row.svg', svg(270, 136, `<g fill="${INK}">${[0, 1, 2, 3, 4].map(i => use('m', i * 54, 0, 54, 136)).join('')}</g>`, 'Five identical figures standing in a row'));

// Men as numbers: 4, 200, 10,000, 8 bn.
const pat = (id, w, h) => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><g fill="${INK}">${use("m", 0, 0, w, h)}</g></pattern>`;
write('scale-4.svg', svg(88, 56, `<g fill="${INK}">${[0, 1, 2, 3].map(i => use('m', i * 22, 0, 22, 55)).join('')}</g>`));
write('scale-200.svg', svg(88, 56, `<defs>${pat('p', 8.8, 22)}</defs><g fill="${INK}"><rect width="88" height="56" fill="url(#p)"/></g>`));
write('scale-10000.svg', svg(88, 56, `<defs>${pat('p', 3.3, 8.25)}</defs><g fill="${INK}"><rect width="88" height="56" fill="url(#p)"/></g>`));
write('scale-8bn.svg', svg(88, 56, `<defs>${pat('p', 1.1, 2.75)}</defs><g fill="${INK}"><rect width="88" height="56" fill="url(#p)"/></g>`));

// The way out: men and women holding hands. Arms reach out and down; neighbours' hands meet in one clasp.
const MAN_BODY = '<rect x="6" y="2" width="12" height="5" rx="1.5"/><rect x="6" y="6" width="16" height="2"/><rect x="7.5" y="9" width="9" height="9" rx="3"/><rect x="7" y="20" width="10" height="22" rx="1"/><rect x="7" y="42.8" width="4.6" height="17.2"/><rect x="12.4" y="42.8" width="4.6" height="17.2"/>';
const WOMAN_BODY = '<circle cx="6.6" cy="10.5" r="2.7"/><rect x="7.2" y="5.5" width="10" height="7" rx="3.5"/><rect x="7.5" y="8.5" width="9" height="9.5" rx="4"/><rect x="7.6" y="20" width="8.8" height="13" rx="1"/><path d="M7.6 33.6h8.8l2.6 13.4H5z"/><rect x="8.4" y="47.6" width="3" height="12.4"/><rect x="12.6" y="47.6" width="3" height="12.4"/>';
const seq = 'MWMMWMWWMWMM';
const S = 30; // figure pitch; hands meet halfway between bodies
const HY = 35; // hand height
let body = '', arms = '';
[...seq].forEach((c, i) => {
  const x = i * S + 4;
  body += `<g transform="translate(${x} 0)">${c === 'M' ? MAN_BODY : WOMAN_BODY}</g>`;
  arms += `<line x1="${x + 8.6}" y1="22" x2="${x + 12 - S / 2}" y2="${HY}"/><line x1="${x + 15.4}" y1="22" x2="${x + 12 + S / 2}" y2="${HY}"/>`;
});
const clasps = [...Array(seq.length + 1)].map((_, i) => `<circle cx="${i * S + 4 + 12 - S / 2}" cy="${HY}" r="2.4"/>`).join('');
const JW = seq.length * S + 8;
write('joined.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${4 + 12 - S / 2 - 3} 0 ${JW - (4 + 12 - S / 2 - 3) - 2} 60" role="img" aria-label="Twelve men and women in a row, holding hands"><g fill="${INK}">${body}${clasps}</g><g stroke="${INK}" stroke-width="3.6" stroke-linecap="round">${arms}</g></svg>\n`);

// Marks: three people (navbar logo) and head and cap (favicon).
write('mark.svg', svg(32, 32, `<rect width="32" height="32" rx="6" fill="${OCHRE}"/><g fill="${INK}">${use('m', 2.2, 5, 9.2, 22.5)}${use('w', 11.4, 5, 9.2, 22.5)}${use('m', 20.6, 5, 9.2, 22.5)}</g>`));
write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="${OCHRE}"/><g fill="${INK}" transform="translate(4 5)">${BUST}</g></svg>\n`);
console.log('wrote', fs.readdirSync(out).join(' '));
