function normalize(value) {
  return value.toLocaleLowerCase('de')
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/['’‘]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const home = document.querySelector('[data-home-search]')
if (home) home.hidden = false

const form = document.querySelector('[data-catalog-search]')
if (form) {
  const input = form.elements.q
  const status = document.querySelector('[data-search-status]')
  const alphabet = document.querySelector('[data-alphabet]')
  const groups = [...document.querySelectorAll('[data-letter]')].map(section => ({
    section,
    entries: [...section.querySelectorAll('[data-song]')].map(row => {
      const text = normalize(row.dataset.song)
      return { row, text, simplified: text.replace(/([aou])e/g, '$1') }
    }),
  }))

  function filter() {
    const terms = normalize(input.value).split(' ').filter(Boolean)
    let total = 0
    for (const { section, entries } of groups) {
      let matches = 0
      for (const { row, text, simplified } of entries) {
        row.hidden = !terms.every(term => text.includes(term) || simplified.includes(term))
        if (!row.hidden) matches++
      }
      section.hidden = matches === 0
      total += matches
    }
    alphabet.hidden = terms.length > 0
    status.textContent = total === 0 ? 'Keine Lieder gefunden.' : `${total} ${total === 1 ? 'Lied' : 'Lieder'}`
  }

  function restoreQuery() {
    input.value = new URLSearchParams(location.search).get('q')?.slice(0, input.maxLength) ?? ''
    filter()
  }

  form.hidden = false
  restoreQuery()
  input.addEventListener('input', filter)
  addEventListener('popstate', restoreQuery)
  form.addEventListener('submit', event => {
    event.preventDefault()
    const url = new URL(location.href)
    const query = input.value.trim()
    if (query) url.searchParams.set('q', query)
    else url.searchParams.delete('q')
    if (url.href !== location.href) history.pushState(null, '', url)
    filter()
  })
}
