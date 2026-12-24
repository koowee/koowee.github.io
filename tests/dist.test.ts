import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(import.meta.dirname, '..', 'dist');

export function readPage(relPath: string): string {
  return readFileSync(join(DIST, relPath, 'index.html'), 'utf8');
}

test('home pages carry their language', () => {
  assert.match(readPage(''), /<html lang="en"/);
  assert.match(readPage('fi'), /<html lang="fi"/);
});

const ORDER = ['cadence', 'kirjanpainaja', 'repovahti', 'hilpertti', 'braining', 'lataamo', 'keli', 'palat-hukassa', 'hetki'];
// Released apps show their store badge instead of "Coming soon".
const RELEASED = new Set(['keli', 'hetki', 'repovahti', 'lataamo']);
// Apps in open beta show "Open beta" and link to TestFlight on their own page.
const BETA = new Set(['cadence']);
// Invitation only: the badge shows, the TestFlight link never does.
const CLOSED_BETA = new Set(['kirjanpainaja', 'braining']);

const HOME = {
  en: { dir: '', prefix: '/', hero: 'Apps for iPhone, iPad, Mac and Garmin watches', status: 'Coming soon', released: 'On Connect IQ Store', releasedIos: 'On the App Store', beta: 'Open beta', closedBeta: 'Closed beta' },
  fi: { dir: 'fi', prefix: '/fi/', hero: 'Sovelluksia iPhonelle, iPadille, Macille ja Garmin-kelloihin', status: 'Tulossa', released: 'Connect IQ -kaupassa', releasedIos: 'App Storessa', beta: 'Avoin beta', closedBeta: 'Suljettu beta' },
};
const PLATFORM_TAGS: Record<string, string> = {
  cadence: 'iPhone · iPad',
  kirjanpainaja: 'Mac · iPhone · iPad',
  repovahti: 'iPhone · iPad',
  hilpertti: 'iPad · iPhone',
  braining: 'iPhone · iPad · Mac',
  lataamo: 'iPhone',
  keli: 'Garmin',
  'palat-hukassa': 'iPad · iPhone',
  hetki: 'Garmin',
};

test('home lists all apps in order', () => {
  for (const h of Object.values(HOME)) {
    const page = readPage(h.dir);
    assert.ok(page.includes(h.hero), `hero in ${h.dir || 'en'}`);
    // The featured carousel links to some apps first; the order check is for the full list.
    const html = page.slice(page.indexOf('class="app-grid"'));
    const positions = ORDER.map((slug) => html.indexOf(`href="${h.prefix}${slug}/"`));
    assert.ok(positions.every((p) => p >= 0), `all app links in ${h.dir || 'en'}: ${positions}`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'cards in order');
    for (const slug of ORDER) {
      const card = html.slice(html.indexOf(`href="${h.prefix}${slug}/"`), html.indexOf('</a>', html.indexOf(`href="${h.prefix}${slug}/"`)));
      assert.ok(card.includes(PLATFORM_TAGS[slug]), `${slug} platforms`);
      assert.ok(card.includes(RELEASED.has(slug) ? (PLATFORM_TAGS[slug] === 'Garmin' ? h.released : h.releasedIos) : BETA.has(slug) ? h.beta : CLOSED_BETA.has(slug) ? h.closedBeta : h.status), `${slug} status`);
      if (BETA.has(slug)) assert.ok(readPage(`${h.dir ? h.dir + '/' : ''}${slug}`).includes('href="https://testflight.apple.com/join/'), `${slug} TestFlight link`);
      if (RELEASED.has(slug) && PLATFORM_TAGS[slug] !== 'Garmin') {
        const own = readPage(`${h.dir ? h.dir + '/' : ''}${slug}`);
        assert.ok(own.includes('href="https://apps.apple.com/app/id'), `${slug} App Store link`);
        assert.ok(!own.includes('testflight.apple.com/join/'), `${slug} has no TestFlight link`);
      }
      if (CLOSED_BETA.has(slug)) assert.ok(!readPage(`${h.dir ? h.dir + '/' : ''}${slug}`).includes('testflight.apple.com/join/'), `${slug} has no TestFlight link`);
    }
  }
});

const FEATURED = ['cadence', 'repovahti', 'lataamo', 'braining'];

test('home features apps in their featured order', () => {
  for (const h of Object.values(HOME)) {
    const page = readPage(h.dir);
    const feature = page.slice(page.indexOf('data-feature'), page.indexOf('class="app-grid"'));
    const positions = FEATURED.map((slug) => feature.indexOf(`href="${h.prefix}${slug}/"`));
    assert.ok(positions.every((p) => p >= 0), `featured links in ${h.dir || 'en'}: ${positions}`);
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'featured in order');
    // Only the first slide is reachable before the script runs.
    assert.equal((feature.match(/<article[^>]*\binert\b/g) ?? []).length, FEATURED.length - 1, 'other slides inert');
  }
});

test('app pages exist and link support and privacy', () => {
  for (const h of Object.values(HOME)) {
    for (const slug of ORDER) {
      const base = `${h.dir ? h.dir + '/' : ''}${slug}`;
      const intro = readPage(base);
      assert.ok(intro.includes(`href="${h.prefix}${slug}/support/"`), `${base} → support`);
      assert.ok(intro.includes(`href="${h.prefix}${slug}/privacy/"`), `${base} → privacy`);
      assert.ok(readPage(`${base}/support`).includes('mailto:valkama.app@gmail.com?subject='), `${base} support mailto`);
      const privacy = readPage(`${base}/privacy`);
      assert.match(privacy, /<time datetime="\d{4}-\d{2}-\d{2}"/, `${base} privacy lastUpdated`);
    }
  }
});

test('404 links to both home pages', () => {
  const html = readFileSync(join(DIST, '404.html'), 'utf8');
  assert.ok(html.includes('href="/"'));
  assert.ok(html.includes('href="/fi/"'));
});

test('site privacy exists in both languages', () => {
  assert.match(readPage('privacy'), /<html lang="en"/);
  assert.match(readPage('fi/privacy'), /<html lang="fi"/);
});

import { readdirSync, existsSync, statSync } from 'node:fs';
import { counterpartPath, stripLocale } from '../src/lib/i18n.ts';

function listHtml(dir: string, base = ''): string[] {
  return readdirSync(join(dir, base)).flatMap((name) => {
    const rel = base ? `${base}/${name}` : name;
    if (statSync(join(dir, rel)).isDirectory()) return listHtml(dir, rel);
    return rel.endsWith('.html') ? [rel] : [];
  });
}

const GUIDES = ['cadence', 'hilpertti', 'kirjanpainaja', 'lataamo', 'repovahti'];

const EXPECTED_PATHS = [
  '/', '/privacy/',
  ...ORDER.flatMap((s) => [`/${s}/`, `/${s}/support/`, `/${s}/privacy/`]),
  ...GUIDES.map((s) => `/${s}/guide/`),
].flatMap((p) => [p, p === '/' ? '/fi/' : `/fi${p}`]);

const toFile = (p: string) => `${p.slice(1)}index.html`;

test('exactly the expected pages', () => {
  const files = listHtml(DIST).sort();
  const redirects = ['', 'fi/'].flatMap((lang) =>
    ['', 'guide/', 'support/', 'privacy/'].map((page) => `${lang}revontulet/${page}index.html`));
  // levi/ is a standalone static map page from public/ (no Astro layout, Finnish only).
  const expected = [...EXPECTED_PATHS.map(toFile), '404.html', ...redirects, 'lataamo/volvo/index.html', 'levi/index.html'].sort();
  assert.equal(expected.length, 79);
  assert.deepEqual(files, expected);
});

test('head is correct', () => {
  for (const p of EXPECTED_PATHS) {
    const html = readFileSync(join(DIST, toFile(p)), 'utf8');
    const lang = p.startsWith('/fi/') ? 'fi' : 'en';
    assert.match(html, new RegExp(`<html lang="${lang}"`), p);
    const canon = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(canon, [`https://koowee.github.io${p}`], p);
    const base = stripLocale(p);
    for (const [hl, href] of [['en', base], ['fi', base === '/' ? '/fi/' : `/fi${base}`], ['x-default', base]]) {
      assert.ok(html.includes(`<link rel="alternate" hreflang="${hl}" href="https://koowee.github.io${href}"`), `${p} ${hl}`);
    }
  }
});

test('switch points to counterpart', () => {
  for (const p of [...EXPECTED_PATHS, '/404.html']) {
    const html = readFileSync(join(DIST, p === '/404.html' ? '404.html' : toFile(p)), 'utf8');
    for (const l of ['en', 'fi'] as const) {
      const m = html.match(new RegExp(`<a href="([^"]+)" hreflang="${l}"[^>]*data-lang="${l}"`));
      assert.ok(m, `${p} has ${l} switch`);
      assert.equal(m![1], counterpartPath(p, l), `${p} → ${l}`);
    }
  }
});

test('internal links resolve and end with /', () => {
  for (const file of listHtml(DIST)) {
    const html = readFileSync(join(DIST, file), 'utf8');
    for (const [, href] of html.matchAll(/href="(\/[^"]*)"/g)) {
      if (href === '/favicon.svg' || href.startsWith('/_astro/')) continue;
      if (href.startsWith('/fonts/')) { assert.ok(existsSync(join(DIST, href)), `${file}: ${href} exists`); continue; }
      const [path, anchor] = href.split('#');
      assert.ok(path.endsWith('/'), `${file}: ${href} ends with /`);
      assert.ok(existsSync(join(DIST, toFile(path))), `${file}: ${href} resolves`);
      if (anchor) assert.ok(readFileSync(join(DIST, toFile(path)), 'utf8').includes(`id="${anchor}"`), `${file}: #${anchor} exists`);
    }
  }
});

// Final review: privacy and intro texts must match what the apps actually do.
const text = (rel: string) => readPage(rel).replace(/<[^>]+>/g, ' ').replace(/&#39;|&#x27;|&rsquo;|’/g, "'").replace(/\s+/g, ' ');

test('no internal notes in published HTML', () => {
  for (const file of listHtml(DIST)) {
    assert.doesNotMatch(readFileSync(join(DIST, file), 'utf8'), /DRAFT|Kalle/, file);
  }
});

test('Cadence privacy covers ride start locations and Apple geocoding', () => {
  assert.match(text('cadence/privacy'), /start location/);
  assert.match(text('cadence/privacy'), /Apple['’]s geocoding/);
  assert.match(text('fi/cadence/privacy'), /lähtöpaik/);
});

test('Hilpertti languages are Finnish, English and Swedish', () => {
  assert.match(text('hilpertti'), /Finnish, English and Swedish/);
  assert.match(text('fi/hilpertti'), /suomeksi, englanniksi ja ruotsiksi/);
  assert.doesNotMatch(text(''), /Finnish learning games/);
});

test('Hilpertti privacy mentions parent-started sharing', () => {
  assert.match(text('hilpertti/privacy'), /share/i);
  assert.match(text('fi/hilpertti/privacy'), /jaa/i);
});

test('Revontulet privacy covers reverse geocoding of current location', () => {
  assert.match(text('repovahti/privacy'), /Apple Maps.{0,80}current location/);
});

test('files in the user\'s own folder are said to stay after deleting the app', () => {
  for (const p of ['cadence/privacy', 'kirjanpainaja/privacy']) assert.match(text(p), /stay there until you delete them/, p);
  for (const p of ['fi/cadence/privacy', 'fi/kirjanpainaja/privacy']) assert.match(text(p), /säilyvät siellä, kunnes poistat ne/, p);
});

// #362: Cadence user guide and Q&A.
const GUIDE_TOPICS = {
  en: ['Getting started', 'Bikes and parts', 'Wear and service intervals', 'Services, receipts and warranties', 'Rides',
    'Shopping list', 'Reminders, widget and background refresh', 'Backup and spreadsheet export', "If something doesn't work"],
  fi: ['Aloitus', 'Pyörät ja osat', 'Kuluminen ja huoltovälit', 'Huollot, kuitit ja takuut', 'Ajot',
    'Ostoslista', 'Muistutukset, widget ja taustapäivitys', 'Varmuuskopio ja taulukkovienti', 'Jos jokin ei toimi'],
};

test('Cadence guide has the nine in-app topics with a table of contents', () => {
  for (const [lang, topics] of Object.entries(GUIDE_TOPICS)) {
    const rel = lang === 'en' ? 'cadence/guide' : 'fi/cadence/guide';
    const html = readPage(rel);
    const toc = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
    assert.ok(toc, `${rel} has a toc`);
    const ids = [...toc![0].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.equal(ids.length, 9, `${rel} toc entries`);
    for (const id of ids) assert.ok(html.includes(`<h2 id="${id}"`), `${rel} heading #${id}`);
    const plain = text(rel);
    for (const topic of topics) assert.ok(plain.includes(topic), `${rel}: ${topic}`);
    assert.ok(plain.includes('localhost'), `${rel} has the Strava steps`);
  }
});

// Revontulet guide: the same eleven topics as Settings → Ohje in the app, then the Opas tab's aurora guide.
const REVONTULET_TOPICS = {
  en: ['Getting started', 'Reading the estimate', 'How the estimate is computed', 'Right now', 'Space weather', 'Alerts',
    'Widgets', 'Sighting log', 'Night mode', 'Data sources', "If something doesn't work", 'Aurora guide',
    'Taking photos with a phone'],
  fi: ['Aloitus', 'Arvion lukeminen', 'Miten arvio lasketaan', 'Juuri nyt', 'Avaruussää', 'Ilmoitukset',
    'Widgetit', 'Havaintoloki', 'Yötila', 'Tietolähteet', 'Jos jokin ei toimi', 'Revontuliopas',
    'Kuvaaminen puhelimella'],
};

test('Revontulet guide has the eleven in-app topics, the aurora guide, and its support page links to it', () => {
  for (const [lang, topics] of Object.entries(REVONTULET_TOPICS)) {
    const prefix = lang === 'en' ? '/' : '/fi/';
    const rel = `${prefix.slice(1)}repovahti/guide`;
    const html = readPage(rel);
    const toc = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
    assert.ok(toc, `${rel} has a toc`);
    assert.equal([...toc![0].matchAll(/href="#([^"]+)"/g)].length, 12, `${rel} toc entries`);
    const plain = text(rel);
    for (const topic of topics) assert.ok(plain.includes(topic), `${rel}: ${topic}`);
    assert.ok(readPage(`${prefix.slice(1)}repovahti/support`).includes(`href="${prefix}repovahti/guide/`), `${rel} support → guide`);
  }
});

// Kirjanpainaja guide (koowee/Apps#1171): the Finnish guide follows the Mac app's Help and sidebar and has the
// whole iPhone and iPad help, since the phone app has none of its own; the English page is a short summary.
const KIRJANPAINAJA_TOPICS = {
  en: ['What Kirjanpainaja is', 'Kirjanpainaja Mobiili on iPhone and iPad', 'Your data'],
  fi: ['Mikä Kirjanpainaja on', 'Käyttöönotto', 'Vuoden kulku', 'Yleiskatsaus ja Analyysi', 'Kirjanpito', 'Myynti',
    'Metsä', 'Omaisuus', 'Verotus', 'Asetukset', 'iPhone ja iPad', 'Tiedot, varmuuskopiot ja palautus'],
};
const KIRJANPAINAJA_FI_SUBTOPICS = ['Päiväkirja ja matkat', 'Metsätilat', 'Metsäsuunnitelma ja kartta',
  'Sopimukset ja puukaupat', 'Käyttöönotto ja yhteys Maciin', 'Kuitit ja päiväkirja puhelimessa',
  'Metsä puhelimessa ja iPadilla'];

test('Kirjanpainaja guide has its topics, the whole phone help in Finnish, and its support page links to it', () => {
  for (const [lang, topics] of Object.entries(KIRJANPAINAJA_TOPICS)) {
    const prefix = lang === 'en' ? '/' : '/fi/';
    const rel = `${prefix.slice(1)}kirjanpainaja/guide`;
    const html = readPage(rel);
    const toc = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
    assert.ok(toc, `${rel} has a toc`);
    assert.equal([...toc![0].matchAll(/href="#([^"]+)"/g)].length, topics.length, `${rel} toc entries`);
    const plain = text(rel);
    for (const topic of topics) assert.ok(plain.includes(topic), `${rel}: ${topic}`);
    if (lang === 'fi') for (const topic of KIRJANPAINAJA_FI_SUBTOPICS) assert.ok(plain.includes(topic), `${rel}: ${topic}`);
    else assert.ok(html.includes('href="/fi/kirjanpainaja/guide/"'), `${rel} links to the Finnish guide`);
    assert.ok(readPage(`${prefix.slice(1)}kirjanpainaja/support`).includes(`href="${prefix}kirjanpainaja/guide/`), `${rel} support → guide`);
  }
});

// Hilpertti guide: for parents, with every game of the home screen.
const HILPERTTI_GUIDE = {
  en: {
    topics: ['Home screen', 'Stars and friends', 'Levels', 'The games', 'Parent section'],
    games: ['Maze', 'Colours', 'Numbers', 'Odd one out', 'Colouring', 'Strings', 'Differences', 'Pairs', 'Memory',
      'Sounds', 'Draw', 'Puzzle', 'Balloons', 'Repeat'],
  },
  fi: {
    topics: ['Kotinäkymä', 'Tähdet ja ystävät', 'Tasot', 'Pelit', 'Vanhempien osio'],
    games: ['Labyrintti', 'Värit', 'Numerot', 'Erilainen', 'Väritys', 'Langat', 'Erot', 'Parit', 'Muisti', 'Äänet',
      'Piirrä', 'Palapeli', 'Ilmapallot', 'Toista'],
  },
};

test('Hilpertti guide has its topics and all fourteen games, and its support page links to it', () => {
  for (const [lang, { topics, games }] of Object.entries(HILPERTTI_GUIDE)) {
    const prefix = lang === 'en' ? '/' : '/fi/';
    const rel = `${prefix.slice(1)}hilpertti/guide`;
    const html = readPage(rel);
    const toc = html.match(/<nav class="toc"[\s\S]*?<\/nav>/);
    assert.ok(toc, `${rel} has a toc`);
    assert.equal([...toc![0].matchAll(/href="#([^"]+)"/g)].length, topics.length, `${rel} toc entries`);
    const plain = text(rel);
    for (const topic of topics) assert.ok(plain.includes(topic), `${rel}: ${topic}`);
    for (const game of games) assert.ok(html.includes(`<strong>${game}.</strong>`), `${rel}: ${game}`);
    assert.ok(readPage(`${prefix.slice(1)}hilpertti/support`).includes(`href="${prefix}hilpertti/guide/`), `${rel} support → guide`);
  }
});

test('only apps with a guide link to one', () => {
  for (const h of Object.values(HOME)) {
    for (const slug of ORDER) {
      const base = `${h.dir ? h.dir + '/' : ''}${slug}`;
      const has = readPage(base).includes(`href="${h.prefix}${slug}/guide/"`);
      assert.equal(has, GUIDES.includes(slug), `${base} guide link`);
    }
  }
});

test('Cadence support has a Q&A that links to the guide', () => {
  for (const [rel, prefix] of [['cadence/support', '/'], ['fi/cadence/support', '/fi/']]) {
    const html = readPage(rel);
    assert.ok(html.includes(`href="${prefix}cadence/guide/"`), `${rel} → guide`);
    assert.ok((html.match(/<details>/g) ?? []).length >= 10, `${rel} has at least 10 questions`);
  }
  assert.doesNotMatch(text('cadence/support'), /Merkitse huolletuksi|Vaihda uuteen|Asetukset/, 'English labels in English');
  assert.doesNotMatch(text('cadence/support') + text('cadence'), /in Finnish for now|The app is in Finnish/);
  assert.match(text('cadence/support'), /English/);
});

test('the old contact address is gone everywhere', () => {
  for (const file of listHtml(DIST)) {
    assert.ok(!readFileSync(join(DIST, file), 'utf8').includes('valkama.apps@'), file);
  }
});

// Repovahti's first name was Revontulet: the old addresses lead to the new ones.
test('old Revontulet addresses redirect to Repovahti', () => {
  for (const lang of ['', 'fi/']) {
    for (const page of ['', 'guide/', 'support/', 'privacy/']) {
      const html = readPage(`${lang}revontulet/${page}`);
      assert.ok(html.includes(`/${lang}repovahti/${page}`), `${lang}revontulet/${page} → repovahti`);
    }
  }
});

// The English Repovahti pages use the app's English names, not Finnish ones (Kalle 2026-11-12).
test('English Repovahti pages have no Finnish UI words', () => {
  for (const page of ['repovahti/guide', 'repovahti/support', 'repovahti/privacy', 'repovahti']) {
    const plain = text(page);
    for (const word of ['mahdollisuus', 'Epätodennäköistä', 'Paras aika', 'Hyvä aika', 'Loppuyö', 'Ennakkoilmoitus',
      'Muistutus', 'Suosikit', 'Paikan yö', 'Näytä loki', 'Ennuste', 'Seuraavat', 'Opas']) {
      assert.ok(!plain.includes(word), `${page}: ${word}`);
    }
  }
});

test('braining pages say where transcription happens and who stores the files', () => {
  assert.match(text('braining'), /Mac app transcribes/);
  assert.match(text('fi/braining'), /Mac litteroi/);
  // Since the CloudKit move the data syncs through the private iCloud database, not an iCloud Drive folder.
  for (const p of ['braining/privacy', 'fi/braining/privacy']) assert.match(readPage(p), /CloudKit/, p);
  assert.match(readPage('braining/privacy'), /30 days after it is transcribed/);
  assert.match(readPage('fi/braining/privacy'), /30 päivää litteroinnin jälkeen/);
  assert.match(readPage('braining/privacy'), /microphone/);
  assert.match(readPage('fi/braining/privacy'), /mikrofoni/);
  // Intro and support describe the CloudKit app, not the old iCloud Drive folder setup.
  for (const p of ['braining', 'fi/braining', 'braining/support', 'fi/braining/support']) {
    assert.doesNotMatch(readPage(p), /iCloud Drive/, p);
  }
  assert.match(readPage('braining/support'), /Mac app/);
  assert.match(readPage('fi/braining/support'), /Mac-sovellus/);
});

test('braining support says reminders follow the notes to every device', () => {
  // Since Apps#658 every device schedules the synced reminders; saving on each device is no longer needed.
  assert.match(readPage('braining/support'), /Do reminders arrive on every device\?/);
  assert.match(readPage('fi/braining/support'), /Tuleeko muistutus kaikille laitteille\?/);
  assert.doesNotMatch(readPage('braining/support'), /save it there/);
  assert.doesNotMatch(readPage('fi/braining/support'), /tallenna se siellä/);
});

// Apps#982: the model's source is named, the licences are listed, and no setting that does not exist is advised.
test('braining pages name the model source, list the licences and describe sync as the app has it', () => {
  for (const p of ['braining/privacy', 'fi/braining/privacy']) assert.match(readPage(p), /Hugging Face/, p);
  for (const p of ['braining/support', 'fi/braining/support']) {
    const page = readPage(p);
    assert.match(page, /Apache/, `${p} licences`);
    assert.match(page, /Copyright \(c\) 2024 argmax, inc\./, `${p} WhisperKit notice`);
  }
  assert.doesNotMatch(readPage('braining/support'), /In the settings, choose/);
  assert.doesNotMatch(readPage('fi/braining/support'), /Valitse asetuksista/);
});

test('braining pages say the iPhone can transcribe by itself when turned on', () => {
  assert.match(text('braining/support'), /Does the iPhone transcribe by itself\?/);
  assert.match(text('fi/braining/support'), /Litteroiko iPhone itse\?/);
  for (const p of ['braining/support', 'fi/braining/support']) assert.match(text(p), /627 MB|627 Mt/, p);
  for (const p of ['braining', 'fi/braining', 'braining/privacy', 'fi/braining/privacy']) assert.match(text(p), /iPhone/, p);
  assert.match(text('braining/privacy'), /transcribes its own recordings on the device/);
  assert.match(text('fi/braining/privacy'), /litteroi omat äänitteensä laitteella/);
});

test('lataamo is on the App Store: no page of it carries a TestFlight link or beta text', () => {
  for (const p of ['lataamo', 'lataamo/support', 'lataamo/guide', 'fi/lataamo', 'fi/lataamo/support', 'fi/lataamo/guide']) {
    assert.ok(!readPage(p).includes('testflight.apple.com/join/'), p);
  }
  assert.doesNotMatch(readPage('lataamo/support'), /closed beta/);
  assert.doesNotMatch(readPage('fi/lataamo/support'), /suljetussa beta-testissä/);
});

test('lataamo support says which price is shown and where the car figures come from', () => {
  assert.match(readPage('lataamo/support'), /price that applies right now/);
  assert.match(readPage('fi/lataamo/support'), /tämän hetken hinnan/);
  assert.match(readPage('lataamo/support'), /75 % of the WLTP/);
  assert.match(readPage('fi/lataamo/support'), /75 % WLTP-lukemasta/);
});

test('lataamo support says the range goes down by the weather on the route, with the winter fallback', () => {
  assert.match(readPage('lataamo/support'), /1 % for every degree/);
  assert.match(readPage('fi/lataamo/support'), /1 % jokaista astetta/);
  assert.match(readPage('lataamo/support'), /from October to April/);
  assert.match(readPage('fi/lataamo/support'), /loka–huhtikuussa/);
});

test('lataamo privacy names the Finnish Meteorological Institute forecast request', () => {
  assert.match(readPage('lataamo/privacy'), /Finnish Meteorological Institute/);
  assert.match(readPage('fi/lataamo/privacy'), /Ilmatieteen laito/);
});

test('lataamo pages credit the data source and say where the location goes', () => {
  assert.match(readPage('lataamo'), /Fintraffic \/ digitraffic\.fi, license CC 4\.0 BY/);
  assert.match(readPage('fi/lataamo'), /Fintraffic \/ digitraffic\.fi, lisenssi CC 4\.0 BY/);
  assert.match(readPage('lataamo/privacy'), /leave the phone only for Apple(’|')s map services/);
  assert.match(readPage('lataamo/privacy'), /The Institute gets three points of the route at about one kilometre(’|')s precision and the hours you are expected to be there/);
  assert.match(readPage('fi/lataamo/privacy'), /lähtevät puhelimesta vain Applen karttapalveluun/);
  assert.match(readPage('fi/lataamo/privacy'), /Ilmatieteen laitokselle lähtevät reitin kolme pistettä noin kilometrin tarkkuudella ja tunnit, joina olet niissä/);
  for (const p of ['lataamo/privacy', 'fi/lataamo/privacy']) assert.match(readPage(p), /Volvo ID/, p);
  for (const p of ['lataamo/privacy', 'fi/lataamo/privacy', 'lataamo/support', 'fi/lataamo/support']) {
    assert.match(readPage(p), /Google Maps/, p);
  }
});

// #985: version 1.0 leaves BMW / MINI out of the app, so the Lataamo pages don't offer it either.
test('lataamo pages leave BMW / MINI out in 1.0', () => {
  for (const p of ['lataamo', 'fi/lataamo', 'lataamo/guide', 'fi/lataamo/guide', 'lataamo/privacy', 'fi/lataamo/privacy',
                   'lataamo/support', 'fi/lataamo/support']) {
    assert.doesNotMatch(readPage(p), /BMW|CarData/, p);
  }
});

test('Volvo sign-in returns to the Lataamo app', () => {
  const html = readPage('lataamo/volvo');
  assert.match(html, /<meta name="robots" content="noindex"/);
  assert.ok(html.includes('"lataamo://volvo" + location.search'), 'script forwards the query');
  assert.ok(html.includes('href="lataamo://volvo"'), 'fallback link');
  assert.match(html, /<html lang="fi"/);
});

test('hetki pages credit the weather data', () => {
  assert.match(readPage('hetki/privacy'), /Open-Meteo/);
  assert.match(readPage('fi/hetki/privacy'), /Open-Meteo/);
});

test('keli pages credit the weather data', () => {
  assert.match(readPage('keli'), /Open-Meteo\.com, license CC BY 4\.0/);
  assert.match(readPage('fi/keli'), /Open-Meteo\.com, lisenssi CC BY 4\.0/);
});

test('lataamo guide explains the Volvo keys and the support page links to it', () => {
  for (const prefix of ['/', '/fi/']) {
    const rel = `${prefix.slice(1)}lataamo/guide`;
    const html = readPage(rel);
    assert.ok(html.includes('https://koowee.github.io/lataamo/volvo/'), `${rel} redirect URI`);
    for (const scope of ['openid', 'energy:state:read', 'conve:vehicle_relation', 'offline_access']) {
      assert.ok(html.includes(scope), `${rel} ${scope}`);
    }
    assert.ok(html.includes('developer.volvocars.com'), `${rel} portal`);
    assert.ok(readPage(`${prefix.slice(1)}lataamo/support`).includes(`href="${prefix}lataamo/guide/`), `${rel} support → guide`);
  }
});

test('levi map page ships with its data', () => {
  const html = readPage('levi');
  assert.match(html, /<html lang="fi"/);
  assert.ok(html.includes('https://tiles.mapterhorn.com/{z}/{x}/{y}.webp'), 'terrain from Mapterhorn');
  assert.ok(html.includes('© Mapterhorn') && html.includes('CC BY 4.0') && html.includes('OpenStreetMap'), 'attribution');
  assert.ok(html.includes('Moottorikelkkareitit') && html.includes('Talvipolut'), 'winter layer toggles');
  assert.ok(html.includes('frendsapp.com/api/'), 'levi.fi status source');
  // one data folder per area; the page switches between them (#levi, #yllas, #pallas)
  for (const area of ['levi', 'yllas', 'pallas']) {
    assert.ok(html.includes(`data-area="${area}"`), `${area} button`);
    for (const f of ['layers.json', 'winter.json', 'landcover.png']) assert.ok(existsSync(join(DIST, 'levi', 'data', area, f)), `${area}/${f}`);
    const layers = JSON.parse(readFileSync(join(DIST, 'levi', 'data', area, 'layers.json'), 'utf8'));
    for (const k of ['buildings', 'roads', 'water', 'places']) assert.ok(layers[k]?.features?.length > 0, `${area} ${k}`);
    // winter layers come straight from OpenStreetMap
    const winter = JSON.parse(readFileSync(join(DIST, 'levi', 'data', area, 'winter.json'), 'utf8'));
    for (const k of ['pistes', 'lifts', 'nordic']) assert.ok(winter[k]?.features?.length > 0, `${area} ${k}`);
  }
  // pistes and lifts keep the refs (E.1, GE) that levi.fi status uses
  const levi = JSON.parse(readFileSync(join(DIST, 'levi', 'data', 'levi', 'winter.json'), 'utf8'));
  assert.ok(levi.pistes.features.some((f: any) => f.properties.ref === 'E.1'), 'piste refs');
  assert.ok(levi.lifts.features.some((f: any) => f.properties.ref === 'GE'), 'lift refs');
});

test('Lataamo price supplement is served as a version-1 file (koowee/Apps#1012)', () => {
  const file = JSON.parse(readFileSync(join(DIST, 'lataamo', 'hintalisa.json'), 'utf8'));
  assert.equal(file.version, 1);
  const faast = file.operators.find((o: { names: string[] }) => o.names.includes('Faast'));
  assert.ok(faast.dc > 0 && faast.ac > 0);
  assert.match(faast.source, /^https:\/\//);
  // a text-only entry: the price varies per site (koowee/Apps#1059)
  const aimo = file.operators.find((o: { names: string[] }) => o.names.includes('Aimo Charge'));
  assert.ok(aimo.member && aimo.dc === undefined && aimo.ac === undefined);
  assert.match(readPage('fi/lataamo/privacy'), /hintalisa\.json/);
  assert.match(readPage('lataamo/privacy'), /hintalisa\.json/);
});
