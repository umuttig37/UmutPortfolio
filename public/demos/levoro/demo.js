const states = ['NEW', 'CONFIRMED', 'IN_TRANSIT', 'DELIVERED', 'ASSIGNED_TO_DRIVER', 'CANCELLED']
const labels = ['Uusi', 'Vahvistettu', 'Kuljetuksessa', 'Toimitettu', 'Noudossa', 'Peruutettu']
const prefix = 'levoro:demo:v2:'
const statusKey = id => prefix + 'status:' + id
const orderKey = id => prefix + 'order:' + id
const rows = () => [...document.querySelectorAll('#ordersTableBody .order-row')]
const dateLabel = value => value.split('-').reverse().join('.')
const distance = order => order.km === null ? 'Perushinta' : order.km + ' km'
const sampleCents = [29500,26500,41000,19500,32000,26000]
const direction = order => order.back ? 'Meno + paluu' : 'Meno'

window.newOrderId = function () {
  let id
  do id = String(10000000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000000)
  while (localStorage.getItem(orderKey(id)))
  return id
}

window.saveBooking = function (d, km, price) {
  if (!/^\d{8}$/.test(d.id) || localStorage.getItem(orderKey(d.id))) throw Error('Tilausnumero on käytössä')
  const order = {
    id: d.id, created: Date.now(), pickup: d.pickup, dropoff: d.dropoff, km,
    pickupDate: d.pickup_date, deliveryDate: d.last_delivery_date,
    pickupTime: d.pickup_time || '', deliveryTime: d.delivery_time || '',
    plate: d.reg_number, winter: !!d.winter_tires, international: !!d.pickup_from_eu,
    back: d.paluu_auto && !d.pickup_from_eu ? d.return_reg_number : '',
    backWinter: !!d.return_winter_tires, cents: Math.round(price.net * 100)
  }
  localStorage.setItem(orderKey(order.id), JSON.stringify(order))
}

function readOrder(key) {
  try {
    const o = JSON.parse(localStorage.getItem(key))
    if (!o || !/^\d{8}$/.test(o.id) || key !== orderKey(o.id) ||
        !Number.isSafeInteger(o.cents) || o.cents <= 0 || !Number.isFinite(o.created) ||
        !(o.km === null || Number.isFinite(o.km)) ||
        ![o.pickup, o.dropoff, o.pickupDate, o.deliveryDate, o.pickupTime, o.deliveryTime, o.plate, o.back]
          .every(v => typeof v === 'string') || !plate(o.plate, o.international) ||
        (o.back && !plate(o.back))) return null
    return { ...o, ...totals(o.cents, !!o.back) }
  } catch { return null }
}

function statusIndex(id) {
  const saved = states.indexOf(localStorage.getItem(statusKey(id)))
  return saved >= 0 ? saved : id >= 1001 && id <= 1006 ? id - 1001 : 0
}

window.saveDemoStatus = function (status) {
  const id = document.getElementById('current_order_id').value
  if (!states.includes(status)) return { success: false }
  localStorage.setItem(statusKey(id), status)
  return { success: true, message: 'Demotilaus päivitetty', status, status_fi: labels[states.indexOf(status)] }
}

window.filterDemoOrders = function () {
  const query = document.getElementById('searchInput').value.trim().toLowerCase()
  const status = document.getElementById('statusFilter').value
  const days = { today: 1, '7days': 7, '30days': 30 }[document.getElementById('dateFilter').value]
  let count = 0
  for (const row of rows()) {
    const text = row.textContent + ' ' + row.dataset.plate
    row.hidden = !text.toLowerCase().includes(query) || (status && status !== row.dataset.state) ||
      Boolean(days && Number(row.dataset.age) >= days)
    if (!row.hidden) count++
  }
  document.querySelector('#paginationContainer > span').textContent = count ? 'Näytetään 1-' + count + ' / ' + count + ' tilausta' : 'Ei tilauksia'
}

function populate(row, o, admin) {
  const set = (selector, value) => {
    const el = row.querySelector(selector)
    if (el) el.textContent = value
  }
  const link = row.querySelector('a')
  link.href = (admin ? 'admin-' : '') + 'order-1001.html?id=' + o.id
  row.dataset.net = o.total_net
  row.dataset.plate = o.plate + ' ' + o.back
  row.dataset.age = Math.floor((Date.now() - o.created) / 86400000)
  set('.trip-badge', direction(o))
  const price = money(o.total_net) + ' €'
  if (admin) {
    row.cells[0].firstElementChild.textContent = '#' + o.id
    row.cells[2].querySelector('span').textContent = 'Demoasiakas'
    row.dataset.pickup = o.pickup
    row.dataset.dropoff = o.dropoff
    row.dataset.distanceKm = o.km ?? ''
    const locations = row.cells[3].querySelectorAll('span:not([class])')
    locations[0].textContent = o.pickup
    locations[1].textContent = o.dropoff
    row.querySelectorAll('.distance-km-text').forEach(el => el.textContent = distance(o))
    row.cells[5].firstElementChild.textContent = price
  } else {
    set('.order-id-cell, .mobile-card-id', '#' + o.id)
    set('.route-main', o.pickup + ' → ' + o.dropoff)
    set('.route-distance', distance(o))
    set('.eta-date', dateLabel(o.pickupDate))
    set('.eta-time', o.pickupTime)
    set('.mobile-meta-value', row.dataset.plate)
    const amounts = row.querySelectorAll('.price-cell span, .mobile-card-meta-item:last-child span:not(.mobile-meta-label)')
    amounts[0].textContent = price
    amounts[1].textContent = 'sis. alv ' + money(o.gross) + ' €'
  }
}

function dashboard() {
  const admin = !!document.querySelector('#statusFilter')
  const orders = Object.keys(localStorage).filter(key => key.startsWith(orderKey('')))
    .map(readOrder).filter(Boolean).sort((a,b) => a.created - b.created)
  for (const selector of admin ? ['#ordersTableBody .order-row'] : ['.order-row[data-plate]', '.mobile-order-card']) {
    const samples = [...document.querySelectorAll(selector)]
    const badges = samples.map(row => admin ? row.cells[1].firstElementChild : row.querySelector('.status-badge'))
    function apply(row, id) {
      row.dataset.id = id
      const index = statusIndex(id)
      row.dataset.state = states[index]
      row.dataset.status = [3,5].includes(index) ? 'completed' : 'active'
      const badge = badges[index].cloneNode(true)
      if (admin) row.cells[1].replaceChildren(badge)
      else row.querySelector('.status-badge').replaceWith(badge)
    }
    window.addEventListener('storage', event => {
      if (!event.key?.startsWith(statusKey(''))) return
      const row = [...document.querySelectorAll(selector)].find(el => statusKey(el.dataset.id) === event.key)
      if (!row) return
      apply(row, row.dataset.id)
      if (admin) filterDemoOrders()
      else {
        updateCount()
        document.dispatchEvent(new Event('orders-updated'))
      }
    })
    samples.forEach((row,i) => {
      row.dataset.age = i * 2
      row.dataset.plate ||= 'DEM-' + (101 + i)
      const price = totals(sampleCents[i], false)
      if (admin) row.cells[5].firstElementChild.textContent = money(price.net) + ' €'
      else {
        const amounts = row.querySelectorAll('.price-cell span, .mobile-card-meta-item:last-child span:not(.mobile-meta-label)')
        amounts[0].textContent = money(price.net) + ' €'
        amounts[1].textContent = 'sis. alv ' + money(price.gross) + ' €'
      }
      row.dataset.net = price.net
      apply(row, 1001 + i)
    })
    for (const o of orders) {
      const row = samples[0].cloneNode(true)
      populate(row, o, admin)
      apply(row, o.id)
      samples[0].parentElement.prepend(row)
    }
  }
  if (admin) filterDemoOrders()
  function updateCount() {
    const summary = document.querySelector('.dash-subtitle .highlight')
    if (summary) summary.textContent = document.querySelectorAll('.order-row[data-status="active"]').length + ' aktiivista tilausta'
  }
  updateCount()
  const reset = document.createElement('button')
  reset.textContent = 'Palauta demotilaukset'
  reset.style.cssText = 'font-size:14px;text-decoration:underline;padding:12px;display:block;margin:auto'
  reset.onclick = () => {
    if (!confirm('Poistetaanko itse tehdyt demotilaukset ja palautetaanko alkuperäiset tilat?')) return
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(orderKey('')) || key.startsWith(statusKey(''))) localStorage.removeItem(key)
    }
    sessionStorage.removeItem(draftKey)
    location.reload()
  }
  document.querySelector('footer')?.before(reset)
  if (!reset.isConnected) document.body.append(reset)
}

function detail(match) {
  const admin = !!match[1]
  const requested = new URLSearchParams(location.search).get('id')
  const id = requested || match[2]
  const order = requested && readOrder(orderKey(id))
  if (requested && (!order || match[2] !== '1001')) {
    location.replace(admin ? 'index.html' : 'customer.html')
    return
  }
  const index = statusIndex(id)
  if (!order) {
    const price = totals(sampleCents[id - 1001], false)
    const input = document.querySelector('[name=price_gross]')
    if (input) input.value = price.gross.toFixed(2)
    const amounts = admin
      ? [...input.parentElement.parentElement.previousElementSibling.querySelectorAll('div > span:last-child')]
      : [...document.querySelectorAll('div.text-4xl, p')].filter(el => el.textContent.includes('€'))
    const values = admin ? [price.net, price.vat, price.gross] : [price.net, price.gross]
    amounts.forEach((el,i) => {
      if (values[i] !== undefined) el.textContent = (!admin && i === 1 ? 'sis. alv ' : '') + money(values[i]) + ' €'
    })
  }
  if (order) {
    const o = order
    const values = {
      title: 'Tilaus #' + id, created: 'Luotu: ' + new Date(o.created).toLocaleString('fi-FI'),
      customer: 'Demoasiakas', pickup: o.pickup, dropoff: o.dropoff,
      from: dateLabel(o.pickupDate) + ' ' + o.pickupTime,
      to: dateLabel(o.deliveryDate) + ' ' + o.deliveryTime,
      vehicle: o.plate + (o.back ? ' · Paluu: ' + o.back : ''),
      international: o.international ? 'Kyllä' : 'Ei',
      winter: (o.winter ? 'Kyllä' : 'Ei') + (o.back ? ' · Paluu: ' + (o.backWinter ? 'Kyllä' : 'Ei') : ''),
      netLabel: money(o.total_net) + ' €', vatLabel: money(o.vat) + ' €',
      grossLabel: (admin ? '' : 'sis. alv ') + money(o.gross) + ' €'
    }
    document.title = values.title + ' – Levoro'
    for (const field of document.querySelectorAll('[data-order]')) field.textContent = values[field.dataset.order]
    const badge = document.querySelector('[data-km]')
    Object.assign(badge.dataset, {pickup: o.pickup, dropoff: o.dropoff, km: o.km ?? ''})
    badge.textContent = distance(o)
    const trip = document.querySelector('.trip-badge')
    if (trip) trip.textContent = direction(o)
    if (admin) {
      document.querySelector('[name=price_gross]').value = o.gross.toFixed(2)
      document.querySelectorAll('[data-order-id]').forEach(el => el.dataset.orderId = id)
    }
  }
  if (admin) {
    document.getElementById('current_order_id').value = id
    document.querySelector('.status-btn[data-status="' + states[index] + '"]').click()
    window.updateStatusBadge(states[index], labels[index])
  } else {
    const stages = [...document.querySelectorAll('main div.inline-flex.rounded-full')].filter(el =>
      ['Tilaus luotu', 'Vahvistettu', 'Noudossa', 'Kuljetuksessa', 'Toimitettu'].includes(el.lastElementChild?.textContent.trim()))
    stages.forEach((stage, i) => {
      const current = [0,1,4,2,3][i] === index
      stage.classList.toggle('status-badge-breathing', current)
      if (current) stage.setAttribute('aria-current', 'step')
      stage.style.color = current ? '#0977b6' : '#64748b'
      stage.style.backgroundColor = current ? '#e0f2fe' : '#f8fafc'
      stage.style.boxShadow = current ? '0 0 0 2px #bae6fd' : 'none'
    })
    const heading = document.querySelector('h2 .trip-badge')?.parentElement
    if (heading) {
      const info = document.createElement('p')
      info.textContent = labels[index] + (order ? ' · ' + order.plate + (order.back ? ' · Paluu: ' + order.back : '') : '')
      heading.after(info)
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('#ordersTableBody, .mobile-order-card')
  const match = location.pathname.match(/\/(admin-)?order-(\d+)\.html$/)
  if (list) dashboard()
  if (match) detail(match)
  if (list || match) {
    window.addEventListener('storage', event => {
      if (event.key?.startsWith(orderKey('')) || (match && event.key?.startsWith(statusKey('')))) location.reload()
    })
    window.addEventListener('pageshow', event => { if (event.persisted) location.reload() })
  }
})

const demoNotice = () => alert('Esittelyversio. Tietoja ei lähetetä eikä tilausta tehdä.')
document.addEventListener('submit', event => {
  if (/\/(step[1-5]|confirm)\.html$/.test(location.pathname)) return
  event.preventDefault()
  event.stopImmediatePropagation()
  demoNotice()
}, true)

document.addEventListener('click', event => {
  if (event.target.closest('a[href^="step1.html"]')) sessionStorage.removeItem(draftKey)
  if (event.target.closest('a[href="#demo"]')) {
    event.preventDefault()
    event.stopImmediatePropagation()
    demoNotice()
  }
}, true)
