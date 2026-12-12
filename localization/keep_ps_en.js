// Makes the app Pashto + English only, with Pashto as the default language. Safe to run more than once.
//
//   1. assets/index-4NePqLyW.js
//      - language list: پښتو (default, RTL) and English only
//      - start-up language: Pashto, also when a removed language is still saved in the browser
//      - preload list: drops the removed language bundles
//   2. assets/index-D7FMEo1m.css: drops font rules of the removed languages (Pashto keeps Vazirmatn)
//
// Usage (from any directory): node localization/keep_ps_en.js   (run after register_ps.js)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const jsFile = path.join(root, 'assets', 'index-4NePqLyW.js');
const cssFile = path.join(root, 'assets', 'index-D7FMEo1m.css');

const PS = '{code:"ps",name:"پښتو",short:"PS",html:"ps",dir:"rtl",load:()=>Oe(()=>import("./ps.js"),[])}';
const EN = '{code:"en",name:"English",short:"EN",html:"en"}';

let js = fs.readFileSync(jsFile, 'utf8');

// 1a. language list
const start = js.indexOf('Ht=[{code:');
if (start < 0) throw new Error('language list (Ht) not found');
const end = js.indexOf('}];', start);
if (end < 0) throw new Error('end of language list not found');
js = js.slice(0, start) + `Ht=[${PS},${EN}]` + js.slice(end + 2);

// 1b. default language on start-up
const olOld = 'async function Ol(){let e="fa";try{e=localStorage.getItem(mr)||"fa"}catch{}e&&await wr(e,!1).catch(()=>{})}';
const olNew = 'async function Ol(){let e="ps";try{e=localStorage.getItem(mr)||"ps"}catch{}Ht.some(t=>t.code===e)||(e="ps");await wr(e,!1).catch(()=>{})}';
if (js.includes(olOld)) js = js.replace(olOld, olNew);
else if (!js.includes(olNew)) throw new Error('start-up language function (Ol) not found');

// 1c. preload list of the removed bundles
const deps = /m\.f=\["assets\/es-[^\]]*\]/;
if (deps.test(js)) js = js.replace(deps, 'm.f=[]');

fs.writeFileSync(jsFile, js, 'utf8');
const leftover = ['"fa"', '"ar"', '"he"', '"es"', '"zh-TW"'].filter(c => js.includes(`code:${c}`));
if (leftover.length) throw new Error('removed languages still listed: ' + leftover.join(', '));
console.log('index JS: languages = پښتو, English; default = ps');

// 2. CSS rules of the removed languages
let css = fs.readFileSync(cssFile, 'utf8');
const drop = [
  /\[lang\|=ja\]\{[^}]*\}/g,
  /\[lang\|=zh\]\{[^}]*\}/g,
  /\[lang=zh-TW\],\[lang\|=zh-Hant\]\{[^}]*\}/g,
  /\[lang\|=ko\]\{[^}]*\}/g,
  /\[lang\|=hi\]\{[^}]*\}/g,
  /\[lang\|=ar\]\{[^}]*\}/g,
  /\[lang\|=he\]\{[^}]*\}/g,
  /\[lang\|=ar\],\[lang\|=ar\] \*,\[lang\|=hi\],\[lang\|=hi\] \*\{[^}]*\}/g,
  /\[lang\|=fa\],\[lang="fa"\]\{[^}]*\}\n?/g,
  /\[lang\|=fa\] pre,[^{]*\{[^}]*\}\n?/g,
];
let removed = 0;
for (const re of drop) css = css.replace(re, () => { removed++; return ''; });
fs.writeFileSync(cssFile, css, 'utf8');
const still = (css.match(/\[lang\|?="?(fa|ar|he|ja|zh|ko|hi)/g) || []).length;
console.log(`CSS: removed ${removed} rules of other languages; remaining references: ${still}`);
