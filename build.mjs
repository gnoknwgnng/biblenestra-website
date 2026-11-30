// Builds the static site into ./docs (served by GitHub Pages).
//   node build.mjs
// Legal text lives in content/legal.js (a copy of backend/src/lib/legal.js from the app repo; `npm run sync-legal`
// refreshes it). Company details come from site.config.json; an empty value shows a highlighted placeholder.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { renderLegalPage, LEGAL_DOCS, LEGAL_LAST_UPDATED } from './content/legal.js';

const cfg = JSON.parse(readFileSync('site.config.json', 'utf8'));
const OUT = 'docs';
const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ph = (v, label) => (v ? esc(v) : `<span class="ph">[${label}]</span>`);
const emailLink = cfg.email ? `<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>` : '<span class="ph">[CONTACT EMAIL]</span>';
const origin = `https://${cfg.domain}`;

const legalEnv = {
  LEGAL_COMPANY_NAME: cfg.company, LEGAL_ADDRESS: cfg.address, LEGAL_CONTACT_EMAIL: cfg.email,
  LEGAL_GOVERNING_LAW: cfg.governingLaw, LEGAL_EFFECTIVE_DATE: cfg.effectiveDate,
};

function layout({ path, title, description, body, wide = false }) {
  const nav = [['/', 'Home'], ['/support/', 'Support'], ['/privacy/', 'Privacy'], ['/terms/', 'Terms']];
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#0e0c0b">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${origin}${path}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${origin}${path}">
<meta property="og:image" content="${origin}/img/icon.png">
<link rel="icon" type="image/png" href="/img/icon.png">
<link rel="apple-touch-icon" href="/img/icon.png">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<header class="site-head">
  <div class="bar">
    <a class="brand" href="/"><img src="/img/icon.png" alt="" width="32" height="32">BibleNestra</a>
    <nav aria-label="Main">${nav.map(([h, l]) => `<a href="${h}"${h === path ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
  </div>
</header>
<main class="${wide ? 'wide' : 'wrap'}">
${body}
</main>
<footer class="site-foot">
  <div class="bar">
    <div>
      <strong>BibleNestra</strong>
      <p>© ${new Date().getFullYear()} ${ph(cfg.company, 'COMPANY LEGAL NAME')}. All rights reserved.</p>
    </div>
    <nav aria-label="Footer">
      <a href="/privacy/">Privacy Policy</a>
      <a href="/terms/">Terms of Service</a>
      <a href="/delete-account/">Delete your account</a>
      <a href="/support/">Support</a>
    </nav>
  </div>
</footer>
</body>
</html>
`;
}

// ---------- home ----------
const features = [
  ['Read and study the Bible', 'Many translations side by side, commentary, cross references and study tools on every verse.'],
  ['Scripture Companion', 'Share what you are going through and receive verses and a prayer for your moment.'],
  ['Daily bread and reading plans', 'A verse for today, reading plans, and My Scripture Journey to track how far you have come.'],
  ['Prayer Wall', 'Ask for prayer, pray for others and light a candle for the requests you are carrying.'],
  ['Socials', 'A Christian feed with posts, videos and music, plus chats, groups and communities.'],
  ['Books, sermons and learning', 'A Christian books library, sermons, Watch & Learn videos and live services.'],
  ['Memberships and giving', 'Join churches and creators, support causes with Fund Me, and take part in contests.'],
  ['Find Love, jobs and opportunities', 'Meet other believers, and find Christian jobs, events and opportunities.'],
];
const shots = [
  ['01-today.png', 'The Today screen with the verse of the day'],
  ['04-bible-reader.png', 'The Bible reader'],
  ['08-scripture-companion.png', 'Scripture Companion'],
  ['06-socials-feed.png', 'The Socials feed'],
];
const storeButton = (url, label) => (url
  ? `<a class="btn" href="${esc(url)}" rel="noopener">${label}</a>`
  : `<span class="btn soon" aria-disabled="true">${label} · coming soon</span>`);

const home = layout({
  path: '/', wide: true,
  title: 'BibleNestra · Bible, prayer and Christian community in one app',
  description: 'BibleNestra is a Christian app for reading and studying the Bible, daily Scripture, prayer, and community with other believers.',
  body: `
<section class="hero">
  <div class="hero-text">
    <p class="eyebrow">The Christian life app</p>
    <h1>The Bible, prayer and your church family, in one place.</h1>
    <p class="lead">BibleNestra is a mobile app for reading and studying Scripture, praying with others, and sharing life with believers around the world.</p>
    <div class="cta">
      ${storeButton(cfg.playStoreUrl, 'Google Play')}
      ${storeButton(cfg.appStoreUrl, 'App Store')}
    </div>
    <p class="fine">Sign in with your email, Google or Apple account. See our <a href="/privacy/">Privacy Policy</a> and <a href="/terms/">Terms of Service</a>.</p>
  </div>
  <div class="hero-shot"><img src="/img/${shots[0][0]}" alt="${esc(shots[0][1])}" width="1170" height="2532"></div>
</section>

<section class="band">
  <h2>What you can do in BibleNestra</h2>
  <ul class="grid">
    ${features.map(([h, p]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n    ')}
  </ul>
</section>

<section class="band">
  <h2>A look inside</h2>
  <div class="shots">
    ${shots.slice(1).map(([f, alt]) => `<figure><img loading="lazy" src="/img/${f}" alt="${esc(alt)}" width="1170" height="2532"><figcaption>${esc(alt)}</figcaption></figure>`).join('\n    ')}
  </div>
</section>

<section class="band">
  <h2>Your account and your data</h2>
  <ul class="grid three">
    <li><h3>How sign-in works</h3><p>You can sign in with an email code, a password, Google or Apple. From Google or Apple we receive only your name, email address and profile photo, and we use them only to create and secure your BibleNestra account.</p></li>
    <li><h3>What we do with data</h3><p>We do not sell your personal information. The <a href="/privacy/">Privacy Policy</a> lists what we collect, why, and who processes it for us.</p></li>
    <li><h3>You stay in control</h3><p>You can delete your account and its data at any time, in the app or by asking us. See <a href="/delete-account/">Delete your account</a>.</p></li>
  </ul>
</section>
`,
});

// ---------- legal pages (text from content/legal.js) ----------
function legalPage(slug) {
  const html = renderLegalPage(slug, legalEnv);
  const start = html.indexOf('<div class="eyebrow">');
  const end = html.indexOf('<footer class="foot">');
  if (start < 0 || end < 0) throw new Error(`legal page ${slug}: markers not found`);
  // internal links in the legal text are "/privacy" etc.; this site serves them with a trailing slash
  const inner = html.slice(start, end).replace(/href="\/(terms|privacy|delete-account)(#[^"]*)?"/g, 'href="/$1/$2"');
  const doc = LEGAL_DOCS[slug];
  return layout({
    path: `/${slug}/`,
    title: `${doc.title} · BibleNestra`,
    description: `${doc.title} for the BibleNestra app. Last updated ${LEGAL_LAST_UPDATED}.`,
    body: `<article class="legal">${inner}</article>`,
  });
}

// ---------- support ----------
const support = layout({
  path: '/support/',
  title: 'Support · BibleNestra',
  description: 'Get help with the BibleNestra app: contact details, account questions and how to delete your account.',
  body: `
<article class="legal">
<div class="eyebrow">Help</div>
<h1>Support</h1>
<p>We are glad to help. Email us at ${emailLink} and include your @handle and the phone you use. We aim to reply within two working days.</p>

<h2>Common questions</h2>
<h3>I can't sign in</h3>
<p>Use the same method you signed up with (email code, password, Google or Apple). If you signed up with "Hide my email" on Apple, sign in with Apple again and do not type an email address.</p>
<h3>How do I cancel BibleNestra Plus?</h3>
<p>Plus is billed by Google Play or the App Store. Cancel in your store account: on Android, Play Store › Payments and subscriptions; on iPhone, Settings › your name › Subscriptions.</p>
<h3>How do I delete my account?</h3>
<p>In the app: Profile › Account › Delete my account. Full details are on <a href="/delete-account/">Delete your account</a>.</p>
<h3>How do I report a post or a person?</h3>
<p>Open the ⋯ menu on the post, comment or profile and choose Report. Our team reviews every report.</p>
<h3>Privacy requests</h3>
<p>To ask for a copy of your data, a correction or deletion, email ${emailLink} from the address you signed in with. See the <a href="/privacy/">Privacy Policy</a>.</p>

<h2>Company</h2>
<p>BibleNestra is provided by ${ph(cfg.company, 'COMPANY LEGAL NAME')}, ${ph(cfg.address, 'REGISTERED ADDRESS')}.</p>
</article>
`,
});

const notFound = layout({
  path: '/404.html', title: 'Page not found · BibleNestra', description: 'Page not found.',
  body: '<article class="legal"><div class="eyebrow">404</div><h1>Page not found</h1><p>That page does not exist. Go back to the <a href="/">home page</a>.</p></article>',
});

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true });
const write = (file, text) => { const p = `${OUT}/${file}`; mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true }); writeFileSync(p, text); };
write('index.html', home);
for (const slug of Object.keys(LEGAL_DOCS)) write(`${slug}/index.html`, legalPage(slug));
write('support/index.html', support);
write('404.html', notFound);
cpSync('src/styles.css', `${OUT}/styles.css`);
cpSync('src/img', `${OUT}/img`, { recursive: true });
write('CNAME', `${cfg.domain}\n`);
write('.nojekyll', '');
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
const pages = ['/', '/privacy/', '/terms/', '/delete-account/', '/support/'];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${origin}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
if (existsSync('src/extra')) cpSync('src/extra', OUT, { recursive: true });

const missing = Object.entries({ company: cfg.company, address: cfg.address, email: cfg.email, governingLaw: cfg.governingLaw, effectiveDate: cfg.effectiveDate }).filter(([, v]) => !v).map(([k]) => k);
console.log(`Built ${pages.length + 1} pages into ${OUT}/`);
if (missing.length) console.log(`Placeholders still shown for: ${missing.join(', ')} (fill them in site.config.json)`);
