import { mkdir, writeFile } from 'node:fs/promises'
import { collections, featured, songs, themes } from './catalog.mjs'

const output = new URL('./docs/', import.meta.url)
const sorted = [...songs].sort((a, b) => a.title.localeCompare(b.title, 'de'))
const special = songs.find(song => song.slug === featured)
const chosen = ['alle-voegel-sind-schon-da', 'der-mond-ist-aufgegangen', 'summ-summ-summ']
  .map(slug => songs.find(song => song.slug === slug))
  .filter(Boolean)
const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

if (!special || new Set(songs.map(song => song.slug)).size !== songs.length ||
    [...Object.keys(themes), ...songs.map(song => song.slug)].some(slug => !validSlug.test(slug)) ||
    collections.some(key => !themes[key]) ||
    songs.some(song => !song.title || !song.lyrics || !song.source?.[0] ||
      !song.source?.[1]?.startsWith('https://') || !song.themes.length ||
      song.themes.some(key => !themes[key]))) {
  throw new Error('Der Liedkatalog enthält fehlende Angaben oder ungültige Verweise.')
}

const esc = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const songUrl = song => `lieder/${song.slug}/`
const themeUrl = key => `sammlungen/${key}/`
const songCount = count => `${count} ${count === 1 ? 'Lied' : 'Lieder'}`

async function page(path, title, description, active, render) {
  const prefix = '../'.repeat(path.split('/').filter(Boolean).length) || './'
  const nav = (label, href, key) =>
    `<a href="${prefix}${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`
  const dir = new URL(path, output)
  await mkdir(dir, { recursive: true })
  await writeFile(new URL('index.html', dir), `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#fcfaf4">
  <title>${esc(title ? `${title} · Kinderlieder` : 'Kinderlieder – Liedtexte zum Mitsingen')}</title>
  <link rel="stylesheet" href="${prefix}styles.css">
  <script defer src="${prefix}search.js"></script>
</head>
<body>
  <a class="skip" href="#inhalt">Zum Inhalt</a>
  <header class="site-header wrap">
    <a class="brand" href="${prefix}"><span aria-hidden="true">♫</span> Kinderlieder</a>
    <nav aria-label="Hauptnavigation">${nav('Startseite', '', 'home')}${nav('Alle Lieder', 'lieder/', 'catalog')}${nav('Sammlungen', 'sammlungen/', 'themes')}</nav>
  </header>
  <main id="inhalt" class="wrap">${render(prefix)}</main>
  <footer class="site-footer wrap"><a class="brand" href="${prefix}"><span aria-hidden="true">♫</span> Kinderlieder</a><p>Traditionelle Liedtexte zum Mitsingen</p></footer>
</body>
</html>
`.replace(/[ \t]+$/gm, ''))
}

function searchForm(action, live = false) {
  return `<form class="search" role="search" action="${action}"${live ? ' data-catalog-search hidden' : ''}>
    <label class="sr-only" for="liedsuche">Lied finden</label>
    <input id="liedsuche" name="q" type="search" placeholder="Titel oder Liedanfang eingeben" autocomplete="off" maxlength="160">
    <button type="submit">Suchen</button>
  </form>`
}

function themeCards(keys, prefix) {
  return `<ul class="theme-grid">${keys.map(key => {
    const theme = themes[key]
    const count = songs.filter(song => song.themes.includes(key)).length
    return `<li><a class="theme-card ${theme.color}" href="${prefix}${themeUrl(key)}">
      <span class="theme-icon" aria-hidden="true">${theme.icon}</span>
      <strong>${esc(theme.title)}</strong><small>${songCount(count)}</small>
    </a></li>`
  }).join('')}</ul>`
}

function songList(entries, prefix, searchable = false) {
  return `<ul class="song-list">${entries.map(song => {
    const searchText = [song.title, ...(song.aliases ?? []), ...song.lyrics.split('\n').slice(0, 2)].join(' ')
    return `<li${searchable ? ` data-song="${esc(searchText)}"` : ''}>
      <a href="${prefix}${songUrl(song)}">
        <span class="song-icon" aria-hidden="true">♪</span>
        <span><strong>${esc(song.title)}</strong><small>${esc(themes[song.themes[0]].title)}</small></span>
        <span class="row-marker" aria-hidden="true">›</span>
      </a>
    </li>`
  }).join('')}</ul>`
}

await page('', '', 'Traditionelle deutsche Kinderlieder mit Liedtexten, Quellen und Sammlungen zum Stöbern.', 'home', prefix => `
  <section class="hero" aria-labelledby="willkommen">
    <div class="hero-copy">
      <p class="eyebrow">Das Liederbuch zum Mitsingen</p>
      <h1 id="willkommen">Kinderlieder<br><em>für jeden Tag.</em></h1>
      <p>Vom ersten Frühlingslied bis zum Gute-Nacht-Klassiker. Finde den Text zu deinem Lieblingslied.</p>
      <div class="home-search" data-home-search hidden>${searchForm(prefix + 'lieder/')}</div>
      <noscript><a class="button" href="${prefix}lieder/">Zu allen Liedern</a></noscript>
    </div>
    <div class="hero-art" aria-hidden="true">
      <span class="art-disc"></span><span class="art-staff"></span>
      <span class="art-note art-note-main">♫</span><span class="art-note art-note-small">♪</span>
      <span class="art-star art-star-top">✦</span><span class="art-star art-star-bottom">✧</span>
    </div>
  </section>
  <section class="section" aria-labelledby="themen">
    <div class="section-heading"><h2 id="themen">Nach Themen stöbern</h2><a class="text-link" href="${prefix}sammlungen/">Alle Sammlungen</a></div>
    ${themeCards(collections, prefix)}
  </section>
  <div class="home-bottom section">
    <section class="featured" aria-labelledby="empfehlung">
      <p class="eyebrow">Lied im Spotlight</p>
      <h2 id="empfehlung">${esc(special.title)}</h2>
      ${special.featuredDescription ? `<p>${esc(special.featuredDescription)}</p>` : ''}
      <a class="button" href="${prefix}${songUrl(special)}">Liedtext lesen</a>
    </section>
    <section aria-labelledby="klassiker">
      <div class="section-heading"><h2 id="klassiker">Zum Mitsingen</h2><a class="text-link" href="${prefix}lieder/">Alle Lieder von A bis Z</a></div>
      ${songList(chosen, prefix)}
    </section>
  </div>`)

const alphabet = Map.groupBy(sorted, song => song.title[0].normalize('NFD').replace(/\p{M}/gu, '').toUpperCase())
await page('lieder/', 'Alle Lieder von A bis Z', 'Das Verzeichnis deutscher Kinderlieder. Stöbere von A bis Z oder suche nach einem Lied.', 'catalog', prefix => `
  <header class="page-intro"><p class="eyebrow">Liederverzeichnis</p><h1>Alle Lieder von A bis Z</h1>
  <p>Suche nach einem Titel oder nach den ersten Worten eines Liedes.</p></header>
  ${searchForm('./', true)}
  <p class="result-status" role="status" data-search-status>${songCount(songs.length)}</p>
  <nav class="alphabet" aria-label="Anfangsbuchstaben" data-alphabet>
    ${[...alphabet.keys()].map(letter => `<a href="#buchstabe-${esc(letter)}">${esc(letter)}</a>`).join('')}
  </nav>
  ${[...alphabet].map(([letter, entries]) => `<section class="letter-group" data-letter>
    <h2 id="buchstabe-${esc(letter)}">${esc(letter)}</h2>${songList(entries, prefix, true)}
  </section>`).join('')}`)

await page('sammlungen/', 'Sammlungen', 'Kinderlieder nach Jahreszeit, Anlass und Thema entdecken.', 'themes', prefix => `
  <header class="page-intro"><h1>Sammlungen</h1><p>Finde ein Lied für den nächsten Anlass oder stöbere nach deinem Lieblingsthema.</p></header>
  ${themeCards(collections, prefix)}
  <section class="section"><h2>Weitere Themen</h2>${themeCards(Object.keys(themes).filter(key => !collections.includes(key)), prefix)}</section>`)

for (const [key, theme] of Object.entries(themes)) {
  const entries = sorted.filter(song => song.themes.includes(key))
  await page(themeUrl(key), theme.title, theme.description, '', prefix => `
    <a class="back-link" href="${prefix}sammlungen/">Alle Sammlungen</a>
    <header class="page-intro"><h1>${esc(theme.title)}</h1><p>${esc(theme.description)}</p></header>
    <p class="result-status">${songCount(entries.length)}</p>
    ${songList(entries, prefix)}`)
}

for (const song of songs) {
  const related = sorted.filter(other => other !== song && other.themes.includes(song.themes[0])).slice(0, 3)
  await page(songUrl(song), song.title, `Liedtext zu „${song.title}“ mit Quelle und verwandten Kinderliedern.`, '', prefix => `
    <a class="back-link" href="${prefix}lieder/">Alle Lieder</a>
    <header class="page-intro"><p class="eyebrow">Liedtext</p><h1>${esc(song.title)}</h1></header>
    <div class="song-layout">
      <article class="lyrics" aria-label="Liedtext">
        ${song.lyrics.split('\n\n').map(verse => `<p>${esc(verse).replaceAll('\n', '<br>')}</p>`).join('')}
      </article>
      <aside class="song-aside" aria-labelledby="liedinfos">
        <h2 id="liedinfos">Zum Lied</h2>
        <dl>
          ${song.author ? `<dt>Text</dt><dd>${esc(song.author)}</dd>` : ''}
          ${song.composer ? `<dt>Melodie</dt><dd>${esc(song.composer)}</dd>` : ''}
          ${song.aliases?.length ? `<dt>Auch bekannt als</dt><dd>${song.aliases.map(esc).join(', ')}</dd>` : ''}
          <dt>Textquelle</dt><dd><a class="text-link" href="${esc(song.source[1])}">${esc(song.source[0])}</a></dd>
        </dl>
        <ul class="tags">${song.themes.map(key => `<li><a href="${prefix}${themeUrl(key)}">${esc(themes[key].title)}</a></li>`).join('')}</ul>
      </aside>
    </div>
    ${related.length ? `<section class="section related"><h2>Ähnliche Lieder</h2>${songList(related, prefix)}</section>` : ''}`)
}

console.log(`${songs.length} Lieder und ${Object.keys(themes).length} Themenseiten in docs/ erstellt.`)
