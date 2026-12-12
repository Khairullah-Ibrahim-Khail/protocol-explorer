// Builds the Afghan Pashto (ps) language module, assets/ps.js.
//
// Pipeline:
//   chunk_N.json (English source keys)  +  chunk_N_ps.json (Pashto)
//     -> translations_ps.json           (merged, checked)
//     -> assets/ps.js                   (strings + patterns + shared bidi post-processor)
// Then run inject_translations.js, which appends the expanded-protocol
// strings from dictionary.json (built by build_dictionary.py) to assets/ps.js.
//
// Usage (from any directory):
//   node localization/build_ps_module.js
//   node localization/inject_translations.js   (from the repository root)

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const readJson = f => JSON.parse(fs.readFileSync(path.join(here, f), 'utf8'));

const strings = {};
const problems = [];
for (let n = 1; n <= 5; n++) {
  const source = readJson(`chunk_${n}.json`);
  const ps = readJson(`chunk_${n}_ps.json`);
  for (const key of Object.keys(source)) {
    const value = ps[key];
    if (typeof value !== 'string' || !value.trim()) problems.push(`chunk ${n}: missing "${key}"`);
    else strings[key] = value;
  }
  for (const key of Object.keys(ps)) if (!(key in source)) problems.push(`chunk ${n}: unknown key "${key}"`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}

fs.writeFileSync(path.join(here, 'translations_ps.json'), JSON.stringify(strings, null, 2), 'utf8');

const code = `import { a as d } from "./shared-CAKwAg2C.js";

const strings = ${JSON.stringify(strings, null, 2)};

const segments = n => n === "1" ? "1 سګمنټ" : \`\${n} سګمنټونه\`;
const records = n => n === "1" ? "1 ریکارډ" : \`\${n} ریکارډونه\`;

const patterns = [
  [/^([\\d,]+) bytes$/, "$1 بایټه"],
  [/^(Ethernet II|IPv4|UDP|TCP) · (\\d+) bytes$/, "$1 · $2 بایټه"],
  [/^(Application Data|Handshake|Change Cipher Spec), ([\\d,]+) bytes?$/, "$1، $2 بایټه"],
  [/^([\\d,]+) bytes: report\\.pdf, bytes (.+)$/, "$1 بایټه: report.pdf، بایټونه $2"],
  [/^VOICE (\\d+)$/, "غږ $1"],
  [/^REMOTE (\\d+)$/, "د هغوی غږ $1"],
  [/^(.+) h later$/, "$1 ساعته وروسته"],
  [/^(.+) min later$/, "$1 دقیقې وروسته"],
  [/^(.+) s later$/, "$1 ثانیې وروسته"],
  [/^(\\S+) \\(relative\\)$/, "$1 (نسبي)"],
  [/^(\\d+) \\(ephemeral\\)$/, "$1 (لنډمهاله)"],
  [/^(\\d+) TCP segments$/, (t, e) => e === "1" ? "1 TCP سګمنټ" : \`\${e} TCP سګمنټونه\`],
  [/^(\\d+) segments$/, (t, e) => segments(e)],
  [/^(.*), (\\d+) segments$/, (t, e, s) => \`\${e}، \${segments(s)}\`],
  [/^TLS 1\\.3 · (\\d+) records? · bytes (.+) of (.+)$/, (t, e, s, r) => \`TLS 1.3 · \${records(e)} · بایټونه \${s} له \${r}\`],
  [/^TLS 1\\.3 · (\\d+) records?$/, (t, e) => \`TLS 1.3 · \${records(e)}\`],
  [/^Ethernet padding · (\\d+) bytes$/, "د اترنېټ ډکوونه · $1 بایټه"],
  [/^(\\d+) zero bytes, up to the 300-byte minimum$/, "$1 صفر بایټه، څو 300 بایټه لږترلږه اندازې ته ورسېږي"],
  [/^(\\d+) zero bytes$/, "$1 صفر بایټه"],
  [/^(\\d+) random bytes$/, "$1 تصادفي بایټه"],
  [/^Seen as it leaves (.+)$/, "هغه وخت لیدل شوی چې له $1 څخه وځي"],
  [/^Option (\\d+)$/, "اختیار $1"],
  [/^value (\\d+), echo (\\d+)$/, "ارزښت $1، بازتاب $2"],
  [/^20 bytes, plus (\\d+) of options\\.$/, "20 بایټه، جمع $1 بایټه اختیارونه."],
  [/^Windows starts at (\\d+)\\. Set to (\\d+) on purpose here\\.$/, "وینډوز له $1 پیلوي. دلته په قصدي ډول $2 ته ټاکل شوی."],
  [/^Started at (\\d+); (\\d+) routers? on the way each took 1\\.$/, (t, e, s) => s === "1" ? \`له \${e} پیل شو؛ په لاره کې یوازیني روټر 1 کم کړ.\` : \`له \${e} پیل شو؛ په لاره کې \${s} روټرونو هر یوه 1 کم کړ.\`],
  [/^all (\\d+) bytes of it$/, "ټول $1 بایټه یې"],
  [/^The packet that caused this, as the reporting device received it \\(TTL (\\d+)\\), so the sender can tell which packet it was\\.$/, "هغه پاکټ چې دا پیغام یې رامنځته کړ، هماغسې چې راپور ورکوونکې وسیلې ترلاسه کړ (TTL $1)، څو لېږونکی پوه شي چې کوم پاکټ و."],
  [/^Port (\\d+), TLS from the start$/, "پورټ $1، له پیله TLS"],
  [/^(\\d+), TLS from the start$/, "$1، له پیله TLS"]
];

// The app passes the locale tag "en-US" through the translator (toLocaleString(b("en-US"))).
// The shared RTL post-processor would wrap it in bidi isolates, which is not a valid locale
// and throws a RangeError in the packet inspector, so bare locale tags are left untouched.
const post = s => /^[a-z]{2,3}(-[A-Z]{2})?$/.test(s) ? s : d(s);

const ps = {
  strings,
  patterns,
  post
};

export default ps;
`;

fs.writeFileSync(path.join(root, 'assets', 'ps.js'), code, 'utf8');
console.log(`assets/ps.js generated: ${Object.keys(strings).length} strings, size ${Buffer.byteLength(code, 'utf8')} bytes.`);
