// Makes the pages listed in members-only.json sign-in only. Run after changing the list or their pictures:  node scripts/members-only.mjs
// It (1) keeps those pages out of the help search and search engines, and (2) writes nginx/members-only.conf for the web server.
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
const docs = 'src/content/docs';
const list = JSON.parse(readFileSync('members-only.json', 'utf8'));
const walk = d => readdirSync(d).flatMap(f => statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f).replace(/\\/g, '/')]);
const fileOf = slug => ['.md', '.mdx'].map(e => `${docs}/${slug}${e}`).find(existsSync);
const members = new Set(list.map(s => { const f = fileOf(s); if (!f) throw new Error('No page for ' + s); return f; }));
for (const f of members) {
  const t = readFileSync(f, 'utf8');
  if (/^pagefind: false$/m.test(t.split('\n---')[0])) continue;
  writeFileSync(f, t.replace(/^---\r?\n/, m => `${m}pagefind: false\nhead:\n  - tag: meta\n    attrs:\n      name: robots\n      content: noindex\n`));
}
const pics = text => new Set(text.match(/\/screenshots\/[\w./-]+\.(?:png|jpe?g|webp|gif|mp4)/g) || []);
const open = new Set(), closed = new Set();
for (const f of walk('src')) if (/\.(mdx?|astro|css|ts|mjs)$/.test(f)) for (const p of pics(readFileSync(f, 'utf8'))) (members.has(f) ? closed : open).add(p);
// every picture that no open page shows is closed, also the ones no page uses today
const all = walk('public/screenshots').filter(f => /\.(png|jpe?g|webp|gif|mp4)$/i.test(f)).map(f => f.slice('public'.length));
const odd = all.filter(p => !/^[\w./-]+$/.test(p));
if (odd.length) throw new Error('Rename these pictures (only letters, numbers, . _ - are allowed): ' + odd.join(', '));
const onlyClosed = all.filter(p => !open.has(p)).sort();
const esc = s => s.replace(/[.]/g, '\\.');
const block = re => `location ~ ${re} {
    auth_request /_ll_access;
    error_page 401 403 500 502 503 504 /members-only.html;
    add_header Cache-Control "private, no-store" always;
    try_files $uri $uri/ =404;
}
`;
let conf = `# Written by scripts/members-only.mjs. Do not edit by hand.
location = /_ll_access {
    internal;
    proxy_pass http://api_prod/api/v1/help/access;
    proxy_pass_request_body off;
    proxy_set_header Content-Length "";
    proxy_set_header Host api.lumberlinq.com;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
`;
conf += block(`^/(${list.join('|')})(/|/index\\.html)?$`);
for (let i = 0; i < onlyClosed.length; i += 20) conf += block(`^(${onlyClosed.slice(i, i + 20).map(esc).join('|')})$`);
writeFileSync('nginx/members-only.conf', conf);
console.log(members.size, 'pages,', onlyClosed.length, 'pictures closed,', all.length - onlyClosed.length, 'open (shown on public pages),', [...closed].filter(p => open.has(p)).length, 'shared');
