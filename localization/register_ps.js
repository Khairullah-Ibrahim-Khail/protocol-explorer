// Pashto typography for the prebuilt app. Safe to run more than once.
//
//   assets/index-D7FMEo1m.css: uses the bundled Vazirmatn font for Pashto text
//   (Vazirmatn covers ټ ډ ړ ږ ښ څ ځ ګ ڼ ې ۍ) and keeps code/hex in Iosevka.
//
// The language list itself (پښتو + English, Pashto by default) is set by keep_ps_en.js.
//
// Usage (from any directory): node localization/register_ps.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cssFile = path.join(root, 'assets', 'index-D7FMEo1m.css');

// 2. typography
let css = fs.readFileSync(cssFile, 'utf8');
const marker = '/* Pashto (ps) */';
const psRules = `${marker}
[lang|=ps]{font-family:'Vazirmatn',Iosevka,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
[lang|=ps] pre,[lang|=ps] code,[lang|=ps] .mono,[lang|=ps] .packet-byte,[lang|=ps] .wire-cell,[lang|=ps] .f-hex,[lang|=ps] .f-dec{font-family:Iosevka,'Vazirmatn',monospace}
`;
if (css.includes(marker)) {
  console.log('CSS: Pashto rules already present.');
} else {
  css = css.replace(/\s*$/, '\n') + psRules;
  fs.writeFileSync(cssFile, css, 'utf8');
  console.log('CSS: Pashto font rules added.');
}
