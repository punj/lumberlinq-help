// After the build: take the sign-in-only pages out of the site map, so search engines are not sent to them.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
const list = JSON.parse(readFileSync('members-only.json', 'utf8'));
for (const f of readdirSync('dist').filter(n => /^sitemap-\d+\.xml$/.test(n))) {
  const xml = readFileSync('dist/' + f, 'utf8');
  writeFileSync('dist/' + f, xml.replace(/<url>.*?<\/url>/gs, u => list.some(s => u.includes('/' + s + '/<')) ? '' : u));
}
