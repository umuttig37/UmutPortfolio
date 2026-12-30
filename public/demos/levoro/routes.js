if ('serviceWorker' in navigator && /\/(calculator|step[1-5]|confirm)\.html$/.test(location.pathname)) {
  navigator.serviceWorker.register('./offline.js', { updateViaCache: 'none' }).catch(() => {
    console.warn('Levoron offline-tilaa ei voitu ottaa käyttöön.')
  })
}

const demoCities = {
  Helsinki: [60.17, 24.94], Tampere: [61.50, 23.76], Turku: [60.45, 22.27],
  Espoo: [60.20, 24.65], Oulu: [65.01, 25.47], Kuopio: [62.89, 27.68],
  Lahti: [60.98, 25.66], Vaasa: [63.09, 21.61], Pori: [61.49, 21.79],
  Jyväskylä: [62.24, 25.75], Vantaa: [60.29, 25.04], Rovaniemi: [66.50, 25.73],
  Joensuu: [62.60, 29.76], Lappeenranta: [61.06, 28.19], Kouvola: [60.87, 26.70],
  Hämeenlinna: [61, 24.46], Seinäjoki: [62.79, 22.84], Kotka: [60.47, 26.94],
  Lempäälä: [61.31, 23.75], Nokia: [61.48, 23.5], Pirkkala: [61.46, 23.64],
  Kerava: [60.4, 25.11], Järvenpää: [60.47, 25.09], Porvoo: [60.39, 25.66],
  Kirkkonummi: [60.12, 24.44], Hyvinkää: [60.63, 24.86], Salo: [60.38, 23.13],
  Mikkeli: [61.69, 27.27], Rauma: [61.13, 21.5], Kokkola: [63.84, 23.13],
}

const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
  .replace(/[,\s]+/g, ' ').trim().replace(/ (suomi|finland)$/, '')
const cities = new Map(Object.keys(demoCities).map(city => [normalize(city), city]))
const streetIndex = new Map()
const [postcodes, records] = window.levoroAddresses || [[], '']
for (const [, place, lat, lon] of postcodes) {
  if (!cities.has(normalize(place))) {
    cities.set(normalize(place), place)
    demoCities[place] = [lat, lon]
  }
}
if (records) {
  for (const row of records.split('\n')) {
    const prefix = normalize(row.slice(0, 3))
    if (!streetIndex.has(prefix)) streetIndex.set(prefix, [])
    streetIndex.get(prefix).push(row)
  }
}

function addressText(input) {
  const text = normalize(input).replace(/(\d) ([a-z])(?= |$)/, '$1$2')
  const [first, ...rest] = text.split(' ')
  return rest.length && (cities.has(first) || /^\d{5}$/.test(first)) && /\d/.test(rest.join(' '))
    ? rest.join(' ') + ' ' + first : text
}

function lookup(input, exact = false) {
  const text = addressText(input)
  if (text.length < 3) return []
  if (cities.has(text)) return [{ description: cities.get(text), city: cities.get(text) }]
  const parts = text.match(/^(.+?)\s+(\d+[a-z]?(?:[-/]\d+[a-z]?)?)(?:\s+(.+))?$/)
  if (exact && !parts) return []
  const [nameOnly, placeOnly] = input.split(',')
  const [, street, number, area = ''] = parts || [null, normalize(nameOnly), null, normalize(placeOnly || '')]
  const results = []
  for (const row of streetIndex.get(street.slice(0, 3)) || []) {
    const [name, id, nums] = row.split('|')
    const key = normalize(name)
    if (parts ? key !== street : !key.startsWith(street)) continue
    const [code, city, lat, lon] = postcodes[id]
    const locations = [normalize(city), code, code + ' ' + normalize(city)]
    if (area && !locations.some(value => exact ? value === area : value.startsWith(area))) continue
    for (const num of number ? [number] : nums.split(' ').slice(0, 2)) {
      if (number && !(' ' + nums + ' ').includes(' ' + number + ' ')) continue
      results.push({ description: name + ' ' + num + ', ' + code + ' ' + city, city, coords: [lat, lon] })
      if (results.length >= 6) return results
    }
  }
  if (!parts) {
    for (const [key, city] of cities) {
      if (key.startsWith(text)) results.push({ description: city, city })
      if (results.length >= 6) break
    }
  }
  return results
}

function resolveAddress(address = '') {
  const matches = lookup(address, true)
  return matches.length === 1 ? matches[0] : null
}

function addressSuggestions(input) {
  const matches = lookup(input)
  const ambiguous = /\s\d+[a-z]?(?:[-/]\d+[a-z]?)?$/.test(normalize(input)) &&
    !/^\d{5} /.test(normalize(input)) && new Set(matches.map(item => item.city)).size > 1
  if (ambiguous) return { predictions: [], message: 'Sama osoite löytyy usealta paikkakunnalta. Lisää postinumero tai paikkakunta.' }
  return {
    predictions: matches.map(({ description }) => ({ description, place_id: description })),
    message: records ? 'Osoitetta ei löytynyt. Tarkista kadunnimi ja talonumero.' : 'Osoiteaineisto ei latautunut. Avaa sivu verkkoyhteydellä.',
  }
}

const demoDraft = readDraft()

function demoQuote(from, to) {
  const origin = resolveAddress(from)
  const destination = resolveAddress(to)
  const pickup = origin?.city
  const dropoff = destination?.city
  if (!pickup || !dropoff || origin.description === destination.description) return null
  const start = origin.coords || demoCities[pickup]
  const end = destination.coords || demoCities[dropoff]
  const sameArea = start[0] === end[0] && start[1] === end[1]
  const examples = {
    'Helsinki-Tampere': [179, 295], 'Turku-Espoo': [151, 265], 'Oulu-Kuopio': [288, 410],
    'Lahti-Helsinki': [105, 195], 'Vaasa-Pori': [193, 320], 'Jyväskylä-Tampere': [150, 260],
  }
  const estimate = Math.round(Math.hypot((start[0] - end[0]) * 111, (start[1] - end[1]) * 52) * 1.2)
  const [km, basePrice] = sameArea ? [null, 80] :
    examples[pickup + '-' + dropoff] || examples[dropoff + '-' + pickup] || [Math.max(1, estimate), 80 + Math.round(estimate * 1.2)]
  const price = totals(basePrice * 50, false)
  const label = point => pickup === dropoff ? point.description.split(', ')[1] || point.city : point.city
  return { pickup: label(origin), dropoff: label(destination), start, end, latlngs: [start, end], km, ...price }
}

function routeError(from, to) {
  if (!resolveAddress(from)) return 'Tarkista lähtöosoite ja valitse se hakutuloksista.'
  if (!resolveAddress(to)) return 'Tarkista kohdeosoite ja valitse se hakutuloksista.'
  return 'Lähtö- ja kohdeosoite eivät voi olla samat.'
}

window.demoRequest = async (path, options = {}) => {
  const body = JSON.parse(options.body || '{}')
  if (path === '/api/places_autocomplete') {
    return Response.json(addressSuggestions(body.query))
  }
  if (path === '/api/quote_for_addresses' || path === '/api/route_geo') {
    const route = demoQuote(body.pickup, body.dropoff)
    return route ? Response.json(route) : Response.json({ error: routeError(body.pickup, body.dropoff) }, { status: 400 })
  }
  if (!options.method || options.method === 'GET') return Response.json({ items: [] })
  return Response.json({ error: 'Osoitteita ei tallenneta demossa.' }, { status: 400 })
}

window.showDemoRoute = (map, from, to) => {
  const route = demoQuote(from, to)
  if (!route) return
  const line = L.polyline(route.latlngs, { color: '#1392ec', weight: 4, dashArray: '8 6' }).addTo(map)
  for (const [city, point] of [[route.pickup, route.start], [route.dropoff, route.end]]) {
    L.circleMarker(point, { radius: 6, fillOpacity: 1, fillColor: 'white' }).bindTooltip(city).addTo(map)
  }
  map.fitBounds(line.getBounds(), { padding: [30, 30], maxZoom: 13 })
}

function setupOrder() {
  const step = Number(location.pathname.match(/step([1-5])\.html$/)?.[1])
  const form = document.querySelector('form[method="POST" i]')
  const today = new Date().toLocaleDateString('sv-SE')
  const roundTrip = demoDraft.paluu_auto && !demoDraft.pickup_from_eu
  if (step) {
    if (!validateSteps(demoDraft, step - 1)) return
    if (step === 3) form.noValidate = true
    if (step === 3) {
      const vehicle = document.getElementById('return-vehicle')
      if (roundTrip) vehicle.hidden = false
      else vehicle.remove()
    }
    for (const field of form.elements) {
      if (!field.name || !Object.hasOwn(demoDraft, field.name)) continue
      if (field.type === 'checkbox') field.checked = demoDraft[field.name]
      else field.value = demoDraft[field.name]
    }
    if (step === 1) {
      form.elements.pickup.value = demoDraft.pickup || 'Helsinki'
      form.elements.pickup_date.value = demoDraft.pickup_date || today
    }
    if (step === 2) {
      document.getElementById('from_step').value = demoDraft.pickup || 'Helsinki'
      document.getElementById('pickup_date_step2').value = demoDraft.pickup_date || today
      form.elements.dropoff.value = demoDraft.dropoff || (resolveAddress(demoDraft.pickup)?.city === 'Tampere' ? 'Helsinki' : 'Tampere')
      form.elements.last_delivery_date.value = demoDraft.last_delivery_date || demoDraft.pickup_date || today
    }
    if (step === 4) {
      form.elements.orderer_phone.value ||= '000 000 0000'
      const notice = document.createElement('p')
      notice.textContent = 'Demo: käytä keksittyjä yhteystietoja. Tilaus tallennetaan vain tähän selaimeen.'
      form.prepend(notice)
    }
    form.addEventListener('input', ({target}) => {
      if (!target.name) return
      document.getElementById(target.name + '-error')?.remove()
      target.removeAttribute('aria-invalid')
      target.removeAttribute('aria-describedby')
    })
    const backButton = form.querySelector('[value=back]')
    if (backButton) backButton.formNoValidate = true
    if (location.search === '?check=1') renderErrors(form, errorsFor(demoDraft, step))
    form.addEventListener('submit', event => {
      event.preventDefault()
      event.stopImmediatePropagation()
      const back = event.submitter?.value === 'back'
      const values = Object.fromEntries(new FormData(form))
      for (const field of form.querySelectorAll('input[type=checkbox]')) values[field.name] = field.checked
      const candidate = { ...demoDraft, ...values }
      if (!back && renderErrors(form, errorsFor(candidate, step))) return
      Object.assign(demoDraft, candidate)
      demoDraft.id ||= newOrderId()
      if (step === 1 && (!demoDraft.paluu_auto || demoDraft.pickup_from_eu)) {
        demoDraft.paluu_auto = false
        delete demoDraft.return_reg_number
        delete demoDraft.return_winter_tires
      }
      sessionStorage.setItem(draftKey, JSON.stringify(demoDraft))
      const next = step + (back ? -1 : 1)
      location.href = next === 6 ? 'confirm.html' : 'step' + next + '.html'
    }, true)
  }
  if (form?.id === 'orderConfirmForm') {
    if (!validateSteps(demoDraft, 4)) return
    const quote = demoQuote(demoDraft.pickup, demoDraft.dropoff)
    const price = totals(Math.round(quote.net * 100), roundTrip)
    for (const section of document.querySelectorAll('[data-return]')) section.hidden = !roundTrip
    const values = { ...demoDraft, pickup_address: demoDraft.pickup, dropoff_address: demoDraft.dropoff,
      trip_label: roundTrip ? 'Menomatka' : 'Kuljetus',
      winter_tires: demoDraft.winter_tires ? 'Kyllä' : 'Ei',
      return_winter_tires: demoDraft.return_winter_tires ? 'Kyllä' : 'Ei',
      return_pickup_display: demoDraft.last_delivery_date, return_delivery_display: demoDraft.last_delivery_date,
      pickup_date_display: demoDraft.pickup_date, delivery_date_display: demoDraft.last_delivery_date,
      km: quote.km, total_km: quote.km * (roundTrip ? 2 : 1),
      ...Object.fromEntries(Object.entries(price).map(([key, amount]) => [key, money(amount)])) }
    for (const el of document.querySelectorAll('[data-field]')) {
      if (quote.km === null && ['km', 'total_km'].includes(el.dataset.field)) {
        el.parentElement.textContent = 'Sama postinumeroalue · perushinta'
      } else el.textContent = values[el.dataset.field] || ''
    }
    form.addEventListener('submit', event => {
      event.preventDefault()
      event.stopImmediatePropagation()
      if (!form.isConnected || form.dataset.saved) return
      const current = readDraft()
      if (!validateSteps(current, 4)) return
      if (JSON.stringify(current) !== JSON.stringify(demoDraft)) return location.reload()
      try {
        saveBooking(demoDraft, quote.km, price)
      } catch {
        alert('Tilausta ei voitu tallentaa. Tarkista selaimen tallennustila ja yritä uudelleen.')
        return
      }
      form.dataset.saved = 'true'
      sessionStorage.removeItem(draftKey)
      form.innerHTML = '<p role="status">Demotilaus vahvistettu. Tilaus näkyy vain tässä selaimessa.</p><a href="customer.html">Takaisin tilauksiin</a>'
      form.querySelector('p').textContent += ' #' + demoDraft.id
    }, true)
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const target = document.getElementById('demo-route')
  if (target) {
    const requested = new URLSearchParams(location.search).get('id')
    const { pickup, dropoff } = (requested && readOrder(orderKey(requested))) || document.getElementById('distanceBadgeText').dataset
    const map = L.map(target, { zoomControl: false, scrollWheelZoom: false })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)
    window.showDemoRoute(map, pickup, dropoff)
  }
  if (window.L) {
    L.Map.addInitHook(function () {
      this.attributionControl?.addAttribution('&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>')
      this.on('layeradd', ({ layer }) => {
        if (!(layer instanceof L.TileLayer)) return
        layer.on('tileerror', () => {
          this.attributionControl?.addAttribution('Karttapohja tarvitsee verkkoyhteyden')
        })
      })
    })
  }
  setupOrder()
})
