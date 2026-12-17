(() => {
'use strict';

const PH = '923085588363';
const EM = 'officialgphub@gmail.com';
const LI = 'https://www.linkedin.com/in/muhammad-ahmed-b58a83409/';
const NF = '73,427';

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const H0 = [document.title, document.querySelector('meta[name=description]').content];
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wa = t => 'https://wa.me/' + PH + (t ? '?text=' + encodeURIComponent(t) : '');

const IC = {
  wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.3 0 .5l-.3.4-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2 1.1 1 2.1 1.3 2.4 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.8.9c.3.1.5.2.5.3.1.2.1.8-.1 1.4z"/></svg>',
  li: '<svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.5 7v.1L12 13l7.5-5.9V7z"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>',
  cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M6 6L5 3H2"/></svg>'
};

const contact = () =>
  `<a class="b bw" href="${wa('Hello CheapBacklinks, I would like to enquire.')}" target="_blank" rel="noopener">${IC.wa}WhatsApp</a>` +
  `<a class="b bl" href="${LI}" target="_blank" rel="noopener">${IC.li}LinkedIn</a>` +
  `<a class="b bm" href="mailto:${EM}">${IC.mail}Email</a>`;

$('#wa').innerHTML = IC.wa;
$('#wa').href = wa('Hello CheapBacklinks, I would like to enquire.');
$('#fc').innerHTML = contact();
const yrEl = document.getElementById('yr');
if (yrEl) yrEl.textContent = new Date().getFullYear();

/* ---------- images ---------- */
const IMG = {
  letters: 'assets/img/seo-letters.jpg',
  search: 'assets/img/seo-search.jpg',
  link: 'assets/img/link.jpg',
  guest: 'assets/img/seo-chart.jpg',
  web: 'assets/img/dashboard.jpg',
  tablet: 'assets/img/tablet.jpg',
  press: 'assets/img/google-search.jpg',
  domain: 'assets/img/domain.jpg',
  poster: 'assets/img/hero-poster.jpg'
};
const ALT = {
  letters: 'SEO letters on a desk with a laptop',
  search: 'A magnifying glass over an SEO search bar',
  link: 'An illustration of linked chain pieces',
  guest: 'A magnifying glass showing a rising SEO chart',
  web: 'A website dashboard with charts',
  tablet: 'A tablet showing SEO icons and growth charts',
  press: 'A search bar illustration',
  domain: 'A globe with a website address bar'
};
const ill = k => `<div class="ph rv"><img src="${IMG[k]}" alt="${ALT[k]}" width="700" height="520" loading="lazy" decoding="async"></div>`;

/* ---------- sample hero data (real high-DA records) ---------- */
const HERO_ROWS = [
  { domain: 'stylevanity.com', da: 100, dr: 50, traffic: '33.5k', price: '120 USDT' },
  { domain: 'plexuss.com', da: 100, dr: 35, traffic: '622.7K', price: '60 USDT' },
  { domain: 'dimensionzen.com', da: 99, dr: 59, traffic: '3.7k', price: '140 USDT' },
  { domain: 'nameradiant.com', da: 99, dr: 32, traffic: '285', price: '110 USDT' },
  { domain: 'guicloud.org', da: 99, dr: 47, traffic: '1.1k', price: '56 USDT' }
];

/* ---------- pages ---------- */
const SV = [
  ['guest-posting', 'Guest Posting', 'An article on a relevant publisher, with a dofollow link and a price shown before you order.', 'guest'],
  ['link-building', 'Link Building', 'Placements chosen by niche and authority. Not a bundled package with a single rate.', 'link'],
  ['press-releases', 'Press Releases', 'Company news carried through news and PR sites, arranged directly with the team.', 'press'],
  ['website-development', 'Website Development', 'A clear business website or store, scoped with the same team that handles publishing.', 'web']
];

const STEPS = [
  ['01', 'Search the catalogue', 'Filter 73,427 publishers by domain, niche, authority and price.'],
  ['02', 'Compare the row', 'DA, DR, traffic and the USDT rate sit together, so the decision is on the page.'],
  ['03', 'Build the cart', 'Choose General or Grey Niche Post. A blank price cannot be added.'],
  ['04', 'Send one order', 'WhatsApp or email receives the domains, the post type and the total.']
];

const WHY = [
  ['Metrics in the open', 'Domain, niche, DA, DR, traffic and the USDT price are on every listing.'],
  ['Authority you can read', 'Domain Authority and Domain Rating are shown so you can judge the site yourself.'],
  ['Niche filters', 'Narrow the catalogue to publishers that fit the campaign, not a generic list.'],
  ['Two prices, kept apart', 'General and Grey Niche Post are priced separately. A missing grey rate is never filled in.'],
  ['One cart, many sites', 'Collect the placements you want, then submit them as a single order.'],
  ['A person replies', 'The order goes to the team on WhatsApp or email. Someone confirms the placement.']
];

const FAQ = [
  ['How does the marketplace work?', 'Browse the catalogue, filter by metrics that matter to you, add preferred sites to your cart, then submit the order via WhatsApp or email. We confirm availability and next steps directly with you.'],
  ['What do DA and DR mean?', 'Domain Authority (DA) and Domain Rating (DR) are third-party metrics that estimate a website’s relative strength. Higher values generally indicate stronger domains, though they are not the only factor to consider.'],
  ['What is a Grey Niche Post?', 'A Grey Niche Post is a publishing option for content in more sensitive or restricted categories. Pricing and availability are shown separately from General Post options.'],
  ['How are prices shown?', 'Prices are listed in USDT. A blank price displays as “—” and cannot be ordered. We never substitute a missing Grey price with a General price.'],
  ['How do I place an order?', 'Add sites to your cart, open the cart drawer, then use the WhatsApp or Email button. The message is pre-filled with your selected domains, post types and total.'],
  ['Can I order multiple sites at once?', 'Yes. Add as many listings as you need. The cart keeps a running total and generates a single order message.']
];

let homeTick;
function startHome() {
  clearInterval(homeTick);
  fillHomeRows();
  const el0 = document.getElementById('hpType');
  if (!el0) return;
  const words = ['your business', 'guest posts', 'high DA sites', 'your niche'];
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el0.textContent = words[0];
    return;
  }
  let i = 0, n = 0, mode = 'type', hold = 0;
  const tick = () => {
    const el = document.getElementById('hpType');
    if (!el) { clearInterval(homeTick); return; }
    const w = words[i];
    if (mode === 'type') {
      n++;
      el.textContent = w.slice(0, n);
      if (n >= w.length) { mode = 'hold'; hold = 14; }
    } else if (mode === 'hold') {
      if (--hold <= 0) mode = 'del';
    } else {
      n = Math.max(0, n - 1);
      el.textContent = w.slice(0, n);
      if (n === 0) { mode = 'type'; i = (i + 1) % words.length; }
    }
  };
  tick();
  homeTick = setInterval(tick, 72);
}

function fillHomeRows() {
  const panel = document.querySelector('.hp-panel');
  if (!panel) return;
  fetch('/api/sites?sort=da&page=1').then(r => r.json()).then(data => {
    if (!document.body.classList.contains('is-home')) return;
    const picked = (data.rows || []).filter(r => r.general != null).slice(0, 5);
    if (picked.length < 3) return;
    const trafficLabel = t => {
      if (t == null || t === '') return '—';
      const raw = String(t).trim();
      if (/[a-z]/i.test(raw)) return raw;
      const n = Number(raw.replace(/,/g, ''));
      if (!isFinite(n)) return raw;
      if (n >= 1e6) return (Math.round(n / 1e5) / 10) + 'M';
      if (n >= 1000) return (Math.round(n / 100) / 10) + 'k';
      return raw;
    };
    const html = picked.map(r =>
      `<div class="hp-row"><span class="hp-dom"><b>${esc(r.domain)}</b><small>${esc(trafficLabel(r.traffic))} traffic</small></span><span>${r.da == null ? '—' : r.da}</span><span class="dr">${r.dr == null ? '—' : r.dr}</span><span class="pr">${esc(String(r.general))} USDT</span></div>`
    ).join('');
    panel.querySelectorAll('.hp-row:not(.hp-row-hd)').forEach(n => n.remove());
    const hd = panel.querySelector('.hp-row-hd');
    if (hd) hd.insertAdjacentHTML('afterend', html);
  }).catch(() => {});
}

function home() {
  const rows = HERO_ROWS.map(r =>
    `<div class="hp-row"><span class="hp-dom"><b>${esc(r.domain)}</b><small>${esc(r.traffic)} traffic</small></span><span>${r.da}</span><span class="dr">${r.dr}</span><span class="pr">${esc(r.price)}</span></div>`
  ).join('');

  const icos = [
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 13a5 5 0 0 0 7.54.54l1.92-1.92a5 5 0 0 0-7.07-7.07L11 6"/><path d="M14 11a5 5 0 0 0-7.54-.54L4.54 12.38a5 5 0 0 0 7.07 7.07L13 18"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19h16M6 16V6.5A2.5 2.5 0 0 1 8.5 4h7A2.5 2.5 0 0 1 18 6.5V16"/><path d="M9 8h6M9 12h6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'
  ];

  return `
<div class="hp">
  <section class="hp-hero">
    <div class="w hp-hero-grid">
      <div class="hp-copy">
        <div class="hp-kicker">Guest posting & link building</div>
        <h1>Buy guest posts from websites you can verify.</h1>
        <p class="hp-lead">CheapBacklinks lists ${NF} publishers with the domain, niche, Domain Authority, Domain Rating, traffic and a USDT price on the same row. Build a cart. Send the order on WhatsApp or email. Nothing is bundled, and a price we cannot show is not a price we charge.</p>
        <div class="hp-actions">
          <a class="b bp" href="#/marketplace">Browse the marketplace</a>
          <a class="b hp-ghost" href="${wa('Hello CheapBacklinks, I would like to enquire.')}" target="_blank" rel="noopener">${IC.wa}Talk on WhatsApp</a>
        </div>
        <ul class="hp-metrics">
          <li><strong>${NF}</strong><span>publisher websites</span></li>
          <li><strong>DA & DR</strong><span>on every listing</span></li>
          <li><strong>USDT</strong><span>shown before you write</span></li>
        </ul>
      </div>
      <figure class="hp-film">
        <video src="assets/search-business.mp4" autoplay muted loop playsinline preload="metadata" aria-label="A search bar types Your Business, the way customers look a company up"></video>
        <figcaption><b>Search your business</b><span>A published page is what they can find.</span></figcaption>
      </figure>
    </div>
  </section>

  <div class="hp-bar">
    <div class="w">
      <div><b>Real domains</b><span>Each row is a website, not a package</span></div>
      <div><b>Niche filters</b><span>Match the publisher to the campaign</span></div>
      <div><b>Grey priced apart</b><span>Never copied from the general rate</span></div>
      <div><b>No price, no order</b><span>A blank stays as “—”</span></div>
    </div>
  </div>

  <section class="hp-services">
    <div class="w">
      <div class="hp-head">
        <div class="ey">Services</div>
        <h2>Four ways to publish. One standard of clarity.</h2>
        <p>Guest posts, links, press and websites. The scope is written in plain language, and the same team handles the work.</p>
      </div>
      <div class="hp-svc">
        ${SV.map((s, i) => `
          <a class="hp-card" href="#/${s[0]}">
            <span class="hp-ico">${icos[i]}</span>
            <h3>${s[1]}</h3>
            <p>${s[2]}</p>
            <span class="hp-more">View service</span>
          </a>`).join('')}
      </div>
    </div>
  </section>

  <section class="hp-split">
    <div class="w hp-split-grid">
      <div>
        <div class="ey">Marketplace</div>
        <h2>Compare it the way a buyer would.</h2>
        <p class="hp-muted">Search a domain, set a niche, a minimum DA and a ceiling in USDT. General and Grey Niche Post stay on separate prices. If a price is missing, the row shows “—” and cannot be added to the cart.</p>
        <ul class="hp-checks">
          <li>${IC.check}<span><b>Domain and niche</b> are visible before you commit to a placement.</span></li>
          <li>${IC.check}<span><b>DA, DR and traffic</b> sit beside the price, not behind a call.</span></li>
          <li>${IC.check}<span><b>One message</b> carries the domains, post types and the total.</span></li>
        </ul>
        <a class="b bp" href="#/marketplace">Open the marketplace</a>
      </div>
      <div class="hp-panel">
        <div class="hp-panel-hd">
          <span>Sample listings</span>
          <span class="hp-live">Highest DA</span>
        </div>
        <div class="hp-row hp-row-hd"><span>Domain</span><span>DA</span><span class="dr">DR</span><span class="pr">Price</span></div>
        ${rows}
        <a class="hp-panel-ft" href="#/marketplace">Open all ${NF} sites <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <section class="hp-how">
    <div class="w">
      <div class="hp-head">
        <div class="ey">How it works</div>
        <h2>From the list to a message.</h2>
        <p>You can see a price before you create an account. There is nothing to unlock.</p>
      </div>
      <div class="hp-steps">
        ${STEPS.map(s => `
          <article class="hp-step">
            <em>${s[0]}</em>
            <h3>${s[1]}</h3>
            <p>${s[2]}</p>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="hp-rules">
    <div class="w hp-rules-grid">
      <div>
        <div class="ey">In writing</div>
        <h2>The rules we do not bury.</h2>
        <p>A catalogue is only worth trusting if the awkward cases are stated up front.</p>
      </div>
      <ol>
        <li><strong>No price, no order.</strong> A blank shows as “—” and that add button stays off.</li>
        <li><strong>Grey niche is its own price.</strong> We never fill a missing grey rate with the general one.</li>
        <li><strong>The cart is the brief.</strong> WhatsApp and email receive the domains, types and total you built.</li>
      </ol>
    </div>
  </section>

  <section class="hp-why">
    <div class="w">
      <div class="hp-head">
        <div class="ey">Why teams use it</div>
        <h2>What you can check before you write to us.</h2>
        <p>The marketplace is the product. The conversation starts after the numbers are on the table.</p>
      </div>
      <div class="hp-why-grid">
        ${WHY.map(w => `
          <article class="hp-why-item">
            <span class="hp-tick">${IC.check}</span>
            <div><h3>${w[0]}</h3><p>${w[1]}</p></div>
          </article>`).join('')}
      </div>
    </div>
  </section>

  <section class="hp-faq">
    <div class="w">
      <div class="hp-head">
        <div class="ey">Questions</div>
        <h2>Before you add a site.</h2>
      </div>
      ${FAQ.map(f => `<details><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
    </div>
  </section>

  <section class="hp-close">
    <div class="w">
      <div class="ey">Next step</div>
      <h2>Open the catalogue, or send the sites you already have in mind.</h2>
      <p>We reply on WhatsApp. If you already know the domains, put them in the cart and the message writes itself.</p>
      <div class="acts hp-close-acts">
        <a class="b bp" href="#/marketplace">Browse the marketplace</a>
        <a class="b hp-ghost" href="${wa('Hello CheapBacklinks, I would like to enquire.')}" target="_blank" rel="noopener">${IC.wa}WhatsApp the team</a>
      </div>
    </div>
  </section>
</div>`;
}

const SD = {
  'guest-posting': ['Guest Posting', 'Guest Posting', 'Publish original articles on relevant, high-authority websites and earn dofollow backlinks that support your search visibility.',
    ['Targeted publisher selection', 'Dofollow editorial links', 'Clear pricing in USDT', 'Direct order workflow'],
    'guest', 'Content that ranks', 'Place your message on real publishing sites.', 'Use the marketplace to compare DA, DR, traffic and price, then submit the sites you want in one order.'],
  'link-building': ['Link Building', 'Link Building', 'Strengthen your website’s authority with carefully selected backlinks from relevant domains.',
    ['Authority-focused selection', 'Relevance and context', 'Transparent metrics', 'Flexible multi-site orders'],
    'link', 'Authority that compounds', 'Build a stronger link profile with measurable publishers.', 'Filter the marketplace by metrics that matter, add preferred domains, and send a clear order.'],
  'press-releases': ['Press Releases', 'Press Releases', 'Distribute business announcements and company news through established news and PR channels.',
    ['Announcement distribution', 'Professional presentation', 'Clear process', 'Direct coordination'],
    'press', 'News that reaches further', 'Share your announcements through publishing networks.', 'Contact us with your release details and preferred distribution approach.'],
  'website-development': ['Website Development', 'Website Development', 'Professional websites and online stores designed for clarity, performance and conversion.',
    ['Business websites', 'Ecommerce stores', 'Clean modern design', 'Practical technical delivery'],
    'web', 'Digital presence that works', 'A website that supports your business goals.', 'Tell us about your project and we will outline the next steps.']
};

function svc(k) {
  const [e, t, l, pts, ik, we, wt, wb] = SD[k];
  return `
<div class="pi">
  <div class="ey">${e}</div>
  <h1>${t}</h1>
  <p>${l}</p>
</div>
<section class="wb">
  ${ill(ik)}
  <div class="rv">
    <div class="ey">${we}</div>
    <h2>${wt}</h2>
    <p>${wb}</p>
    <ul style="margin:20px 0 24px 18px;color:var(--muted)">
      ${pts.map(p => `<li style="margin-bottom:6px">${p}</li>`).join('')}
    </ul>
    <div class="acts">
      <a class="b bp" href="#/marketplace">Browse marketplace</a>
      <a class="b bo" href="#/contact">Contact us</a>
    </div>
  </div>
</section>
<section class="band">
  <div class="w">
    <h2>Ready to get started?</h2>
    <p class="lead">Explore the marketplace or send us a message.</p>
    <div class="acts" style="justify-content:center">${contact()}</div>
  </div>
</section>`;
}

function about() {
  return `
<div class="pi">
  <div class="ey">About</div>
  <h1>About CheapBacklinks</h1>
  <p>A professional SEO publishing marketplace focused on clarity, transparent metrics and straightforward ordering.</p>
</div>
<section>
  <div class="w" style="max-width:720px">
    <h2>What we do</h2>
    <p style="color:var(--muted);margin-bottom:20px">CheapBacklinks helps marketers, agencies and business owners discover publishing websites, evaluate authority metrics and pricing, and submit orders for guest posts and related services.</p>
    <h2 style="margin-top:36px">Our services</h2>
    <p style="color:var(--muted);margin-bottom:12px">We offer four core services:</p>
    <ul style="margin:0 0 24px 20px;color:var(--muted)">
      <li style="margin-bottom:8px"><strong>Guest Posting</strong> — publish articles on high-authority websites.</li>
      <li style="margin-bottom:8px"><strong>Link Building</strong> — build authority through quality backlinks.</li>
      <li style="margin-bottom:8px"><strong>Press Releases</strong> — distribute business announcements.</li>
      <li style="margin-bottom:8px"><strong>Website Development</strong> — professional business sites and stores.</li>
    </ul>
    <h2 style="margin-top:36px">The marketplace</h2>
    <p style="color:var(--muted);margin-bottom:20px">The heart of the platform is a searchable catalogue of ${NF} publisher listings. Each record includes domain, niche, DA, DR, traffic and USDT pricing so you can compare options before ordering.</p>
    <h2 style="margin-top:36px">How to work with us</h2>
    <p style="color:var(--muted)">Browse the marketplace, add preferred sites to your cart, and submit the order via WhatsApp or email. We confirm details directly with you. For service enquiries outside the marketplace, use the contact options on this site.</p>
    <div class="acts" style="margin-top:32px">
      <a class="b bp" href="#/marketplace">Browse marketplace</a>
      <a class="b bo" href="#/contact">Contact us</a>
    </div>
  </div>
</section>`;
}

function contactPage() {
  return `
<div class="pi">
  <div class="ey">Contact</div>
  <h1>Get in touch</h1>
  <p>Reach the team through any of the channels below. We typically reply on WhatsApp.</p>
</div>
<section>
  <div class="w" style="max-width:560px">
    <div class="g" style="gap:16px">
      <a class="cd" href="${wa('Hello CheapBacklinks, I would like to enquire.')}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:16px">
        <div class="svc-ico" style="background:#e8f8ef;color:#25D366">${IC.wa}</div>
        <div><h3 style="margin:0 0 4px">WhatsApp</h3><p style="margin:0">Chat with us directly</p></div>
      </a>
      <a class="cd" href="${LI}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:16px">
        <div class="svc-ico" style="background:#e8f1fa;color:#0A66C2">${IC.li}</div>
        <div><h3 style="margin:0 0 4px">LinkedIn</h3><p style="margin:0">Connect on LinkedIn</p></div>
      </a>
      <a class="cd" href="mailto:${EM}" style="display:flex;align-items:center;gap:16px">
        <div class="svc-ico" style="background:var(--mist);color:var(--navy)">${IC.mail}</div>
        <div><h3 style="margin:0 0 4px">Email</h3><p style="margin:0">Send us a message</p></div>
      </a>
    </div>
  </div>
</section>`;
}

/* ---------- marketplace ---------- */
const st = { q: '', niche: '', type: '', da: 0, max: 0, sort: 'da', page: 1 };
let meta = null, ver = 0, cart = [];
try { cart = JSON.parse(localStorage.getItem('cb_cart') || '[]'); } catch (e) {}

const API = {
  async meta() {
    if (window.LOCAL_API) return window.LOCAL_API.meta();
    const r = await fetch('/api/meta');
    if (!r.ok) throw 0;
    return r.json();
  },
  async sites(p) {
    if (window.LOCAL_API) return window.LOCAL_API.sites(p);
    const q = new URLSearchParams({ page: p.page, q: p.q, niche: p.niche, type: p.type, da: p.da, max: p.max, sort: p.sort });
    const r = await fetch('/api/sites?' + q);
    if (!r.ok) throw 0;
    return r.json();
  }
};

const price = v => v == null ? '—' : v + ' USDT';

const sk = () => {
  let h = '';
  for (let i = 0; i < 8; i++) h += '<div class="sk sk-row"></div>';
  return h;
};

function row(r) {
  const g = r.general, y = r.grey, none = g == null && y == null;
  const nicheLabel = r.niche && r.niche !== 'Grey Niche Post' ? esc(r.niche) : '';
  return `<div class="li">
    <div>
      <div class="d">${esc(r.domain)}</div>
      ${r.type === 'grey' ? '<span class="tg gy">Grey Niche Post</span>' : ''}
      ${nicheLabel ? `<span class="tg">${nicheLabel}</span>` : ''}
    </div>
    <div class="met">${r.da == null ? '—' : r.da}</div>
    <div class="met">${r.dr == null ? '—' : r.dr}</div>
    <div class="met">${esc(r.traffic) || '—'}</div>
    <div class="prc">${price(g)}</div>
    <div class="prc">${price(y)}</div>
    <div class="acts-row">
      ${g != null ? `<button class="add" data-a="${r.id}" data-k="General Post" data-p="${g}" data-d="${esc(r.domain)}">General · ${g}</button>` : ''}
      ${y != null ? `<button class="add" data-a="${r.id}" data-k="Grey Niche Post" data-p="${y}" data-d="${esc(r.domain)}">Grey · ${y}</button>` : ''}
      ${none ? '<button class="add dis" disabled>—</button>' : ''}
    </div>
  </div>`;
}

function mobileCard(r) {
  const g = r.general, y = r.grey, none = g == null && y == null;
  const nicheLabel = r.niche && r.niche !== 'Grey Niche Post' ? esc(r.niche) : '';
  return `<div class="mc-card">
    <div class="mc-top">
      <div>
        <div class="mc-dom">${esc(r.domain)}</div>
        ${r.type === 'grey' ? '<span class="tg gy">Grey Niche Post</span>' : ''}
        ${nicheLabel ? `<span class="tg">${nicheLabel}</span>` : ''}
      </div>
    </div>
    <div class="mc-metrics">
      <div class="mc-met"><span>DA</span><strong>${r.da == null ? '—' : r.da}</strong></div>
      <div class="mc-met"><span>DR</span><strong>${r.dr == null ? '—' : r.dr}</strong></div>
      <div class="mc-met"><span>Traffic</span><strong>${esc(r.traffic) || '—'}</strong></div>
    </div>
    <div class="mc-prices">
      ${g != null ? `<button class="add" data-a="${r.id}" data-k="General Post" data-p="${g}" data-d="${esc(r.domain)}">General · ${g} USDT</button>` : ''}
      ${y != null ? `<button class="add" data-a="${r.id}" data-k="Grey Niche Post" data-p="${y}" data-d="${esc(r.domain)}">Grey · ${y} USDT</button>` : ''}
      ${none ? '<button class="add dis" disabled>Unavailable</button>' : ''}
    </div>
  </div>`;
}

function market() {
  return `
<div class="pi mkt-hd">
  <div class="ey">Marketplace</div>
  <h1>Browse ${NF} publishing sites</h1>
  <p>Search by domain, filter by niche, post type, DA and price. All prices in USDT.</p>
</div>
<section class="mkt-wrap" style="padding-top:0">
  <div class="w">
    <div class="fl">
      <label>Domain search<input id="q" type="search" placeholder="e.g. example.com" aria-label="Search domain" value="${esc(st.q)}"></label>
      <label>Niche<select id="ni" aria-label="Niche"><option value="">All niches</option></select></label>
      <label>Post type<select id="ty" aria-label="Post type">
        <option value="">All types</option>
        <option value="general"${st.type === 'general' ? ' selected' : ''}>General Post</option>
        <option value="grey"${st.type === 'grey' ? ' selected' : ''}>Grey Niche Post</option>
      </select></label>
      <label>Min DA<select id="da" aria-label="Minimum DA">
        <option value="0">Any</option>
        ${[20, 30, 40, 50, 60, 70, 80, 90].map(v => `<option value="${v}"${st.da == v ? ' selected' : ''}>${v}+</option>`).join('')}
      </select></label>
      <label>Max price<select id="mx" aria-label="Maximum price">
        <option value="0">Any</option>
        ${[30, 50, 75, 100, 150, 200, 300].map(v => `<option value="${v}"${st.max == v ? ' selected' : ''}>≤ ${v}</option>`).join('')}
      </select></label>
      <label>Sort<select id="so" aria-label="Sort">
        <option value="da"${st.sort === 'da' ? ' selected' : ''}>DA high–low</option>
        <option value="dr"${st.sort === 'dr' ? ' selected' : ''}>DR high–low</option>
        <option value="traffic"${st.sort === 'traffic' ? ' selected' : ''}>Traffic high–low</option>
        <option value="price_asc"${st.sort === 'price_asc' ? ' selected' : ''}>Price low–high</option>
        <option value="price_desc"${st.sort === 'price_desc' ? ' selected' : ''}>Price high–low</option>
        <option value="az"${st.sort === 'az' ? ' selected' : ''}>A–Z</option>
      </select></label>
      <button class="clr" id="cf" type="button">Clear filters</button>
    </div>
    <div class="cnt2" id="info">Loading…</div>
    <div class="li-hd">
      <span>Domain</span><span style="text-align:center">DA</span><span style="text-align:center">DR</span>
      <span style="text-align:center">Traffic</span><span>General</span><span>Grey</span><span style="text-align:right">Order</span>
    </div>
    <div class="ls" id="lst">${sk()}</div>
    <div class="mc" id="mcl"></div>
    <div class="pg" id="pg"></div>
  </div>
</section>`;
}

async function run() {
  const v = ++ver;
  const lst = $('#lst'), mcl = $('#mcl'), info = $('#info'), pg = $('#pg');
  if (lst) lst.innerHTML = sk();
  if (mcl) mcl.innerHTML = '';
  try {
    const d = await API.sites(st);
    if (v !== ver) return;
    const a = (d.page - 1) * d.per + 1;
    const b = Math.min(d.page * d.per, d.total);
    info.textContent = d.total
      ? `Showing ${a.toLocaleString('en-US')}–${b.toLocaleString('en-US')} of ${d.total.toLocaleString('en-US')} sites`
      : 'No sites match your filters.';
    if (!d.rows.length) {
      lst.innerHTML = '<div class="empty-state"><h3>No results</h3><p>Try adjusting your search or filters.</p><button class="b bo" id="cf2">Clear filters</button></div>';
      mcl.innerHTML = '';
      const cf2 = $('#cf2');
      if (cf2) cf2.onclick = clearFilters;
      pg.innerHTML = '';
      return;
    }
    lst.innerHTML = d.rows.map(row).join('');
    mcl.innerHTML = d.rows.map(mobileCard).join('');
    let phtml = '';
    if (d.pages > 1) {
      phtml += `<button ${d.page <= 1 ? 'disabled' : ''} data-p="${d.page - 1}">← Previous</button>`;
      phtml += `<span>Page ${d.page} of ${d.pages}</span>`;
      phtml += `<button ${d.page >= d.pages ? 'disabled' : ''} data-p="${d.page + 1}">Next →</button>`;
    }
    pg.innerHTML = phtml;
  } catch (e) {
    if (v !== ver) return;
    info.textContent = 'Unable to load listings.';
    lst.innerHTML = '<div class="empty-state"><h3>Something went wrong</h3><p>Please try again.</p><button class="b bp" id="rt">Retry</button></div>';
    const rt = $('#rt');
    if (rt) rt.onclick = run;
  }
}

function clearFilters() {
  st.q = ''; st.niche = ''; st.type = ''; st.da = 0; st.max = 0; st.sort = 'da'; st.page = 1;
  const q = $('#q'), ni = $('#ni'), ty = $('#ty'), da = $('#da'), mx = $('#mx'), so = $('#so');
  if (q) q.value = '';
  if (ni) ni.value = '';
  if (ty) ty.value = '';
  if (da) da.value = '0';
  if (mx) mx.value = '0';
  if (so) so.value = 'da';
  run();
}

async function initMarket() {
  try {
    meta = meta || await API.meta();
    const ni = $('#ni');
    if (ni && meta.niches) {
      ni.innerHTML = '<option value="">All niches</option>' + meta.niches.map(n => `<option value="${esc(n)}"${st.niche === n ? ' selected' : ''}>${esc(n)}</option>`).join('');
    }
  } catch (e) {}
  const bind = (id, key, parse) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener('change', () => { st[key] = parse ? parse(el.value) : el.value; st.page = 1; run(); });
    if (id === '#q') {
      let t;
      el.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { st.q = el.value.trim(); st.page = 1; run(); }, 320); });
    }
  };
  bind('#q', 'q');
  bind('#ni', 'niche');
  bind('#ty', 'type');
  bind('#da', 'da', v => +v || 0);
  bind('#mx', 'max', v => +v || 0);
  bind('#so', 'sort');
  const cf = $('#cf');
  if (cf) cf.onclick = clearFilters;
  const pg = $('#pg');
  if (pg) pg.addEventListener('click', e => {
    const btn = e.target.closest('[data-p]');
    if (btn && !btn.disabled) { st.page = +btn.dataset.p; run(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
  document.addEventListener('click', onAddClick);
  run();
}

function onAddClick(e) {
  const btn = e.target.closest('.add[data-a]');
  if (!btn || btn.disabled) return;
  const id = btn.dataset.a, k = btn.dataset.k, p = +btn.dataset.p, d = btn.dataset.d;
  if (cart.some(c => c.id === id && c.k === k)) { toast('Already in cart'); return; }
  cart.push({ id, d, k, p });
  draw();
  toast('Added to cart');
}

/* ---------- cart ---------- */
const total = () => cart.reduce((a, c) => a + c.p, 0);

function orderText() {
  return 'Hello CheapBacklinks, I would like to order:\n' +
    cart.map((c, i) => `${i + 1}. ${c.d} — ${c.k} — ${c.p} USDT`).join('\n') +
    `\n\nTotal: ${total()} USDT`;
}

function draw() {
  $('#cn').textContent = cart.length;
  try { localStorage.setItem('cb_cart', JSON.stringify(cart)); } catch (e) {}
  const dr = $('#dr');
  if (!dr) return;
  let body = '';
  if (!cart.length) {
    body = '<div class="dr-empty"><p>Your cart is empty.</p><p style="font-size:0.875rem;margin-top:8px">Add sites from the marketplace.</p></div>';
  } else {
    body = cart.map((c, i) => `
      <div class="dr-item">
        <div>
          <div class="di-d">${esc(c.d)}</div>
          <div class="di-m">${esc(c.k)}</div>
          <div class="di-rm" data-rm="${i}">Remove</div>
        </div>
        <div class="di-p">${c.p} USDT</div>
      </div>`).join('');
  }
  dr.innerHTML = `
    <div class="dr-hd"><h2>Your cart</h2><button class="dr-close" id="dx" aria-label="Close cart">×</button></div>
    <div class="dr-body">${body}</div>
    <div class="dr-ft">
      ${cart.length ? `
        <div class="dr-total"><span>Total</span><span>${total()} USDT</span></div>
        <div class="dr-acts">
          <a class="b bw" target="_blank" rel="noopener" href="${wa(orderText())}">${IC.wa} Order on WhatsApp</a>
          <a class="b bm" href="mailto:${EM}?subject=${encodeURIComponent('Order from CheapBacklinks')}&body=${encodeURIComponent(orderText())}">${IC.mail} Order by Email</a>
          <button class="b bo" id="cp">Copy order</button>
        </div>
        <div class="dr-clear" id="cl">Clear cart</div>` : ''}
    </div>`;
  const dx = $('#dx');
  if (dx) dx.onclick = () => cartOpen(false);
  $$('[data-rm]').forEach(el => el.onclick = () => { cart.splice(+el.dataset.rm, 1); draw(); });
  const cp = $('#cp');
  if (cp) cp.onclick = () => { navigator.clipboard.writeText(orderText()).then(() => toast('Order copied')).catch(() => toast('Copy failed')); };
  const cl = $('#cl');
  if (cl) cl.onclick = () => { cart = []; draw(); toast('Cart cleared'); };
}

const toast = m => {
  const t = $('#nt');
  t.textContent = m;
  t.classList.add('on');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove('on'), 1800);
};

const cartOpen = o => {
  $('#dr').classList.toggle('on', o);
  $('#bk').classList.toggle('on', o);
  $('#bk').hidden = !o;
  document.body.style.overflow = o ? 'hidden' : '';
};

/* ---------- router & reveal ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px 15% 0px' });

function arm() {
  $$('.rv:not(.in)').forEach(e => io.observe(e));
  setTimeout(() => $$('.rv:not(.in)').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.top < innerHeight * 1.15) e.classList.add('in');
  }), 40);
}

const PERB = 10;

function blogList(pg) {
  const L = window.LOCAL_BLOG || [];
  const tp = Math.max(1, Math.ceil(L.length / PERB));
  pg = Math.min(Math.max(1, pg || 1), tp);
  const s = (pg - 1) * PERB;
  return `
<div class="pi"><div class="ey">Blog</div><h1>Blog</h1>
<p>Guest posting and link building guides from CheapBacklinks.</p></div>
<section style="padding:28px 0"><div class="w">
  <div class="g g3">${L.slice(s, s + PERB).map(x =>
    `<a class="cd rv" href="#/blog/${x.slug}"><div class="bd2">${esc(x.date)}</div><h3>${esc(x.title)}</h3><p>${esc(x.excerpt)}</p></a>`
  ).join('')}</div>
  ${tp > 1 ? `<div class="pg">
    <a class="b bo" ${pg < 2 ? 'style="opacity:.4;pointer-events:none"' : ''} href="#/blog/page/${pg - 1}">← Newer</a>
    <span>Page ${pg} of ${tp}</span>
    <a class="b bo" ${pg >= tp ? 'style="opacity:.4;pointer-events:none"' : ''} href="#/blog/page/${pg + 1}">Older →</a>
  </div>` : ''}
</div></section>`;
}

function blogPost(x) {
  const body = typeof mdToHtml === 'function' ? mdToHtml(x.body, '#/contact') : esc(x.body).replace(/\n/g, '<br>');
  return `
<div class="pi"><div class="bd2">${esc(x.date)}</div><h1>${esc(x.title)}</h1></div>
<section style="padding:20px 0 50px"><div class="w">
  <div class="art">${body}</div>
  <div class="acts" style="margin-top:28px">
    <a class="b bo" href="#/blog">← Back to blog</a>
    <a class="b bp" href="#/marketplace">Browse the marketplace</a>
  </div>
</div></section>`;
}

function setMeta(title, desc) {
  document.title = title || H0[0];
  const m = document.querySelector('meta[name=description]');
  if (m) m.content = desc || H0[1];
}

function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  const r = parts[0] || 'home';
  if (r === 'how') { location.hash = '#/'; return; }

  let html = '', title = H0[0], desc = H0[1], isHome = false;
  document.removeEventListener('click', onAddClick);

  if (r === 'home' || r === '') {
    html = home();
    isHome = true;
  } else if (SD[r]) {
    html = svc(r);
    title = SD[r][1] + ' - CheapBacklinks';
  } else if (r === 'marketplace') {
    html = market();
    title = 'Marketplace - CheapBacklinks';
    desc = `Browse ${NF} publisher websites. Filter by DA, DR, niche and price.`;
  } else if (r === 'about') {
    html = about();
    title = 'About Us - CheapBacklinks';
  } else if (r === 'contact') {
    html = contactPage();
    title = 'Contact - CheapBacklinks';
  } else if (r === 'blog') {
    if (parts[1] === 'page' && parts[2]) html = blogList(+parts[2]);
    else if (parts[1] && parts[1] !== 'page') {
      const L = window.LOCAL_BLOG || [];
      const post = L.find(p => p.slug === parts[1]);
      if (post) { html = blogPost(post); title = post.title + ' - CheapBacklinks'; }
      else html = blogList(1);
    } else html = blogList(1);
    title = title || 'Blog - CheapBacklinks';
  } else {
    html = home();
    isHome = true;
  }

  document.body.classList.toggle('is-home', isHome);
  if (!isHome) document.body.classList.remove('nav-solid');
  $('#app').innerHTML = html;
  if (isHome) startHome();
  else clearInterval(homeTick);
  setMeta(title, desc);

  // Active nav
  $$('.lk a').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('on', href === '#/' + r || (r === 'home' && href === '#/') || (r === '' && href === '#/'));
  });

  if (r === 'marketplace') initMarket();
  arm();
  window.scrollTo(0, 0);
}

/* ---------- mobile menu ---------- */
const mb = $('#mb'), lk = $('#lk');
mb.addEventListener('click', () => {
  const open = lk.classList.toggle('open');
  mb.classList.toggle('open', open);
  mb.setAttribute('aria-expanded', open);
});
lk.addEventListener('click', e => {
  if (e.target.tagName === 'A') closeMenu();
});
// Close the menu on a tap outside it, or on Escape.
const closeMenu = () => {
  lk.classList.remove('open');
  mb.classList.remove('open');
  mb.setAttribute('aria-expanded', 'false');
};
document.addEventListener('click', e => {
  if (lk.classList.contains('open') && !lk.contains(e.target) && !mb.contains(e.target)) closeMenu();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lk.classList.contains('open')) closeMenu();
});

/* ---------- cart triggers ---------- */
$('#cb').addEventListener('click', () => cartOpen(true));
$('#bk').addEventListener('click', () => cartOpen(false));

/* ---------- init ---------- */
draw();
window.addEventListener('scroll', () => {
  if (!document.body.classList.contains('is-home')) return;
  document.body.classList.toggle('nav-solid', window.scrollY > 18);
}, { passive: true });
window.addEventListener('hashchange', route);
if (window.SSR) {
  // Server-rendered blog page — still arm reveals
  arm();
} else {
  route();
}
})();
