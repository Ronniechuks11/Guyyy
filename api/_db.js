'use strict';
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const DBF = path.join(__dirname, '..', 'data', 'sites.db');
let _db = null;
function getDb() {
  if (!_db) _db = new DatabaseSync(DBF, { readOnly: true });
  return _db;
}

const PAGE = 50;
const SORTS = {
  da: 'da IS NULL, da DESC, domain',
  dr: 'dr IS NULL, dr DESC, domain',
  traffic: 'traffic_num IS NULL, traffic_num DESC, domain',
  price_asc: 'price IS NULL, price ASC, domain',
  price_desc: 'price IS NULL, price DESC, domain',
  az: 'domain'
};
const int = (v, d, lo, hi) => { v = parseInt(v, 10); return isNaN(v) ? d : Math.min(hi, Math.max(lo, v)); };

function getMeta() {
  const db = getDb();
  const total = db.prepare('SELECT COUNT(*) c FROM sites').get().c;
  const niches = db.prepare('SELECT niche FROM sites GROUP BY niche ORDER BY niche COLLATE NOCASE').all().map(r => r.niche);
  return { total, per: PAGE, niches };
}

function getSites(params) {
  const db = getDb();
  const u = params;
  const q = (u.q || '').trim().toLowerCase().slice(0, 80);
  const niche = (u.niche || '').slice(0, 60);
  const type = u.type || '';
  const da = int(u.da, 0, 0, 100);
  const max = int(u.max, 0, 0, 1e7);
  const sort = SORTS[u.sort] ? u.sort : 'da';
  const w = [], p = [];
  if (q) { w.push("domain LIKE ? ESCAPE '\\'"); p.push('%' + q.replace(/[\\%_]/g, c => '\\' + c) + '%'); }
  if (niche) { w.push('niche = ?'); p.push(niche); }
  if (type === 'grey') w.push("post_type = 'Grey Niche Post'");
  else if (type === 'general') w.push("post_type <> 'Grey Niche Post'");
  if (da) { w.push('da >= ?'); p.push(da); }
  if (max) { w.push('price IS NOT NULL AND price <= ?'); p.push(max); }
  const where = w.length ? 'WHERE ' + w.join(' AND ') : '';
  const total = db.prepare('SELECT COUNT(*) c FROM sites ' + where).get(...p).c;
  const pages = Math.max(1, Math.ceil(total / PAGE));
  const page = int(u.page, 1, 1, pages);
  const rows = db.prepare(
    'SELECT id,domain,niche,post_type,da,dr,traffic,general,grey,samples FROM sites ' +
    where + ' ORDER BY ' + SORTS[sort] + ' LIMIT ? OFFSET ?'
  ).all(...p, PAGE, (page - 1) * PAGE).map(r => ({
    id: r.id,
    domain: r.domain,
    niche: r.niche,
    type: r.post_type === 'Grey Niche Post' ? 'grey' : 'general',
    da: r.da,
    dr: r.dr,
    traffic: r.traffic || null,
    general: r.general,
    grey: r.grey,
    samples: r.samples ? r.samples.split(' | ') : null
  }));
  return { total, page, pages, per: PAGE, rows };
}

module.exports = { getMeta, getSites, PAGE };
