#!/usr/bin/env node
// Validate the museum's inline card data before it ships.
//
//   node museum/check-cards.mjs      (or: bun museum/check-cards.mjs)
//
// Errors exit 1. Warnings (duplicate accessions, cross-listed cards) are
// printed but still exit 0, because uid — not id — is the card key.
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(join(here, 'index.html'), 'utf8');
const errors = [];
const warnings = [];
const fail = (m) => errors.push(m);

const block = html.match(/<script id="cards-data" type="application\/json">([\s\S]*?)<\/script>/);
if (!block) {
  console.error('FAIL: #cards-data script block not found in museum/index.html');
  process.exit(1);
}

let data;
try {
  data = JSON.parse(block[1]);
} catch (e) {
  console.error('FAIL: #cards-data is not valid JSON — ' + e.message);
  process.exit(1);
}

const cards = Array.isArray(data.cards) ? data.cards : [];
const clusters = Array.isArray(data.clusters) ? data.clusters : [];
if (!cards.length) fail('cards array is empty');
if (!clusters.length) fail('clusters array is empty');

const REQUIRED = ['id', 'uid', 'title', 'steal_line', 'learn', 'do_not', 'plug', 'bucket', 'room', 'status'];
const seen = new Map();
for (const c of cards) {
  const at = c.uid || c.title || '(card)';
  for (const f of REQUIRED) {
    if (typeof c[f] !== 'string' || !c[f].trim()) fail(`${at}: missing or empty "${f}"`);
  }
  if (!c.uid) continue;
  if (seen.has(c.uid)) fail(`duplicate uid: ${c.uid}`);
  else seen.set(c.uid, c);
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(c.uid)) warnings.push(`${c.uid}: uid has unexpected characters`);
  if (c.status && !['steal', 'park'].includes(c.status)) warnings.push(`${at}: unknown status "${c.status}"`);
}


// best_of (top lines of the source) and images (plates) are optional, but checked when present.
for (const c of cards) {
  const at = c.uid || c.title || '(card)';
  if (c.best_of !== undefined) {
    if (!Array.isArray(c.best_of)) fail(`${at}: best_of must be an array`);
    else {
      if (c.best_of.length > 40) fail(`${at}: best_of has ${c.best_of.length} lines (max 40)`);
      if (c.best_of.some((x) => typeof x !== 'string' || !x.trim())) fail(`${at}: best_of has an empty or non-string line`);
    }
  }
  if (c.images !== undefined) {
    if (!Array.isArray(c.images)) fail(`${at}: images must be an array`);
    else c.images.forEach((im, i) => {
      if (!im || typeof im.src !== 'string' || !im.src.trim()) fail(`${at}: images[${i}] needs a src`);
      else if (!/^(https?:|data:)/.test(im.src) && !existsSync(join(here, im.src))) fail(`${at}: image missing on disk: ${im.src}`);
    });
  }
}

// "next" is editorial, not structural: report the gap without failing the gate.
const noNext = cards.filter((c) => !String(c.next || '').trim()).map((c) => c.uid);
if (noNext.length) {
  warnings.push(
    `${noNext.length} cards have no "next" action: ${noNext.slice(0, 6).join(', ')}${noNext.length > 6 ? ', …' : ''}`
  );
}

// Accession numbers repeat on purpose; uid is the key. Surface them anyway.
const byId = new Map();
for (const c of cards) {
  if (!c.id) continue;
  byId.set(c.id, (byId.get(c.id) || []).concat(c.uid));
}
const dupIds = [...byId].filter(([, v]) => v.length > 1);
if (dupIds.length) {
  warnings.push(
    `${dupIds.length} accession numbers are shared by more than one card: ` +
      dupIds.map(([id, v]) => `${id}(${v.length})`).join(', ')
  );
}

// Cluster integrity: every uid must resolve, and every card must be filed.
const filedIn = new Map();
for (const cl of clusters) {
  if (!cl.id || !cl.title) fail(`cluster ${cl.id || '(no id)'}: needs both id and title`);
  for (const u of cl.uids || []) {
    if (!seen.has(u)) fail(`cluster ${cl.id}: uid is not in cards: ${u}`);
    filedIn.set(u, (filedIn.get(u) || []).concat(cl.id));
  }
}
const cross = [...filedIn].filter(([, cl]) => cl.length > 1);
if (cross.length) {
  const shown = cross.slice(0, 6).map(([u, cl]) => `${u} [${cl.join('+')}]`);
  warnings.push(`${cross.length} cards are cross-listed in more than one cluster: ${shown.join(', ')}${cross.length > 6 ? ', …' : ''}`);
}
for (const c of cards) {
  if (!filedIn.has(c.uid)) fail(`card is in no cluster (invisible on the brain map): ${c.uid}`);
}

// Every hook markdown file the page links must exist on disk.
for (const rel of new Set(html.match(/(?<![\w-])hooks\/[A-Za-z0-9._-]+\.md/g) || [])) {
  if (!existsSync(join(here, rel))) fail(`linked transcription is missing: ${rel}`);
}

// A stated card count in the copy must match the data.
for (const m of html.matchAll(/over (\d+) stolen-fire cards/g)) {
  if (Number(m[1]) !== cards.length) {
    fail(`copy says "over ${m[1]} stolen-fire cards" but the data has ${cards.length}`);
  }
}

const steal = cards.filter((c) => c.status === 'steal').length;
console.log(`cards ${cards.length} · clusters ${clusters.length} · steal ${steal} · park ${cards.length - steal}`);
const links = cards.filter((c) => /^https?:\/\//.test(String(c.source || ''))).length;
const best = cards.filter((c) => Array.isArray(c.best_of) && c.best_of.length).length;
const pics = cards.filter((c) => Array.isArray(c.images) && c.images.length).length;
console.log(`source links (http): ${links}/${cards.length} · best_of: ${best} · cards with images: ${pics}`);
for (const cl of clusters) console.log(`  ${(cl.title || cl.id).padEnd(18)} ${(cl.uids || []).length}`);
for (const w of warnings) console.log('warn: ' + w);
for (const e of errors) console.log('FAIL: ' + e);
console.log(
  errors.length
    ? `\n${errors.length} error(s), ${warnings.length} warning(s)`
    : `\nOK — ${cards.length} cards, ${warnings.length} warning(s)`
);
process.exit(errors.length ? 1 : 0);
