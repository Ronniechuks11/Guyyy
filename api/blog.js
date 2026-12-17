'use strict';
// Vercel serverless handler for the blog. Mirrors the blog routes in server.js:
//   /blog/ and /blog/page/N/  -> post index
//   /<slug>/                  -> single post
const fs = require('fs');
const path = require('path');
const mdToHtml = require('../public/js/md.js');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://cheapbacklinks.blog';
const PERB = 10;

const he = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let POSTS = [];
try { POSTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'blog.json'), 'utf8')); }
catch (e) { console.error('No data/blog.json found.'); }
const BY = new Map(POSTS.map(p => [p.slug, p]));

let SHELL = null;
function shell(o) {
  if (!SHELL) SHELL = fs.readFileSync(path.join(ROOT, 'public', 'index.html'), 'utf8');
  return SHELL.replace(/<title>[\s\S]*?<\/title>/, '<title>' + he(o.title) + '</title>')
    .replace(/(<meta name="description" content=")[^"]*(")/, '$1' + he(o.desc) + '$2')
    .replace(/(<meta property="og:title" content=")[^"]*(")/, '$1' + he(o.title) + '$2')
    .replace(/(<meta property="og:description" content=")[^"]*(")/, '$1' + he(o.desc) + '$2')
    .replace(/(<meta property="og:url" content=")[^"]*(")/, '$1' + o.canon + '$2')
    .replace(/<link rel="canonical"[^>]*>/, '<link rel="canonical" href="' + o.canon + '">')
    .replace('<head>', '<head><base href="/">')
    .replace('<main id="app"></main>', '<main id="app">' + o.html + '</main>')
    .replace('<script src="js/app.js" defer></script>', '<script>window.SSR=1</script><script src="js/app.js" defer></script>');
}

function blogIndex(n) {
  const tp = Math.max(1, Math.ceil(POSTS.length / PERB));
  n = Math.min(Math.max(1, n || 1), tp);
  const cards = POSTS.slice((n - 1) * PERB, n * PERB).map(x =>
    `<a class="cd" href="/${x.slug}/"><div class="bd2">${he(x.date)}</div><h3>${he(x.title)}</h3><p>${he(x.excerpt)}</p></a>`).join('');
  const nav = tp > 1 ? `<div class="pg"><a class="b bo" ${n < 2 ? 'style="opacity:.4;pointer-events:none"' : ''} href="${n - 1 <= 1 ? '/blog/' : '/blog/page/' + (n - 1) + '/'}">← Newer</a><span>Page ${n} of ${tp}</span><a class="b bo" ${n >= tp ? 'style="opacity:.4;pointer-events:none"' : ''} href="/blog/page/${n + 1}/">Older →</a></div>` : '';
  return shell({
    title: 'Blog - CheapBacklinks' + (n > 1 ? ' (Page ' + n + ')' : ''),
    desc: 'Guest posting and link building guides from CheapBacklinks.',
    canon: SITE + (n > 1 ? '/blog/page/' + n + '/' : '/blog/'),
    html: `<div class="pi"><div class="ey">Blog</div><h1>Blog</h1><p>Guest posting and link building guides from CheapBacklinks.</p></div><section style="padding:28px 0"><div class="w"><div class="g g3">${cards}</div>${nav}</div></section>`
  });
}

function blogPost(x) {
  return shell({
    title: x.title + ' - CheapBacklinks',
    desc: x.excerpt.slice(0, 155),
    canon: SITE + '/' + x.slug + '/',
    html: `<div class="pi"><div class="bd2">${he(x.date)}</div><h1>${he(x.title)}</h1></div><section style="padding:20px 0 50px"><div class="w"><div class="art">${mdToHtml(x.body, '/#/contact')}</div><div class="acts" style="margin-top:26px"><a class="b bo" href="/blog/">← Back to blog</a><a class="b bp" href="/#/marketplace">Browse the marketplace</a></div></div></section>`
  });
}

function reply(res, code, body, extra = {}) {
  res.statusCode = code;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  Object.entries(extra).forEach(([k, v]) => res.setHeader(k, v));
  res.end(body);
}

module.exports = (req, res) => {
  try {
    // vercel.json passes the original path as __p; fall back to req.url for local use.
    const u = new URL(req.url, 'http://x');
    const p = u.searchParams.get('__p') || u.pathname;

    if (p === '/blog') return reply(res, 301, '', { Location: '/blog/' });

    let m = /^\/blog\/(?:page\/(\d+)\/?)?$/.exec(p);
    if (m) return reply(res, 200, blogIndex(+m[1] || 1), { 'Cache-Control': 'public, max-age=300' });

    m = /^\/([a-z0-9-]+)\/?$/.exec(p);
    if (m && BY.has(m[1])) {
      if (!p.endsWith('/')) return reply(res, 301, '', { Location: '/' + m[1] + '/' });
      return reply(res, 200, blogPost(BY.get(m[1])), { 'Cache-Control': 'public, max-age=300' });
    }

    return reply(res, 404, '<!DOCTYPE html><title>Not found</title><h1>Page not found</h1>');
  } catch (e) {
    console.error(e);
    return reply(res, 500, 'Server error');
  }
};
