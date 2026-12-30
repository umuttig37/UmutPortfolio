const draftKey = 'levoro:demo:v2:draft'
window.money = amount => amount.toFixed(2).replace('.', ',')

window.totals = function (cents, roundTrip) {
  const back = roundTrip ? Math.round(cents * 7 / 10) : 0
  const total = cents + back
  const tax = Math.round(total * 255 / 1000)
  return { net: cents / 100, return_net: back / 100, total_net: total / 100,
    vat: tax / 100, gross: (total + tax) / 100 }
}

window.readDraft = function () {
  try {
    const data = JSON.parse(sessionStorage.getItem(draftKey))
    if (data && typeof data === 'object' && !Array.isArray(data) &&
        Object.values(data).every(v => typeof v === 'string' || typeof v === 'boolean')) return data
  } catch {}
  return {}
}

function plate(value, international) {
  const text = String(value || '').trim().toUpperCase()
  const fi = text.match(/^([A-ZÅÄÖ]{1,3})[ -]?([1-9]\d{0,2})$/)
  if (fi) return fi[1] + '-' + fi[2]
  if (/^(?:[1-9]\d{0,2}-?[A-ZÅÄÖ]{1,3}|CD[ -]?\d{4}|C[ -]?\d{5})$/.test(text)) return text
  if (international && /^(?=.{3,12}$)(?=.*[A-Z])(?=.*\d)[A-Z0-9]+(?:[ -][A-Z0-9]+){0,2}$/.test(text)) return text
  return ''
}

function errorsFor(d, step) {
  const errors = {}
  const dateOK = value => /^\d{4}-\d\d-\d\d$/.test(value) && Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().startsWith(value)
  const timeOK = value => !value || /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
  if (step === 1) {
    if (!resolveAddress(d.pickup)) errors.pickup = 'Valitse lähtöosoite hakutuloksista.'
    if (!dateOK(d.pickup_date) || d.pickup_date < new Date().toLocaleDateString('sv-SE'))
      errors.pickup_date = 'Valitse tämä päivä tai myöhempi noutopäivä.'
    if (!timeOK(d.pickup_time)) errors.pickup_time = 'Tarkista noutoaika.'
  }
  if (step === 2) {
    if (!demoQuote(d.pickup, d.dropoff)) errors.dropoff = routeError(d.pickup, d.dropoff)
    if (!dateOK(d.last_delivery_date) || d.last_delivery_date < d.pickup_date)
      errors.last_delivery_date = 'Toimituspäivä ei voi olla ennen noutopäivää.'
    if (!timeOK(d.delivery_time) || (d.last_delivery_date === d.pickup_date && d.delivery_time &&
        d.pickup_time && d.delivery_time <= d.pickup_time))
      errors.delivery_time = 'Valitse noutoaikaa myöhempi toimitusaika.'
  }
  if (step === 3) {
    const fields = ['reg_number']
    if (d.paluu_auto && !d.pickup_from_eu) fields.push('return_reg_number')
    for (const key of fields) {
      const normalized = plate(d[key], d.pickup_from_eu)
      if (!normalized) errors[key] = 'Tarkista rekisteritunnus. Kirjoita se esimerkiksi muodossa ABC-123.'
      else d[key] = normalized
    }
  }
  if (step === 4) {
    if (!String(d.orderer_name || '').trim()) errors.orderer_name = 'Kirjoita tilaajan nimi.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.orderer_email)) errors.orderer_email = 'Tarkista sähköpostiosoite.'
    if (!/^\+?[\d ()-]+$/.test(d.orderer_phone) || d.orderer_phone.replace(/\D/g, '').length < 6)
      errors.orderer_phone = 'Tarkista puhelinnumero.'
  }
  return errors
}

window.renderErrors = function (form, errors) {
  form.querySelectorAll('.booking-error').forEach(el => el.remove())
  form.querySelectorAll('[aria-invalid]').forEach(el => el.removeAttribute('aria-invalid'))
  for (const [key, message] of Object.entries(errors)) {
    const field = form.elements[key]
    const note = document.createElement('p')
    note.id = key + '-error'
    note.className = 'booking-error'
    note.style.cssText = 'color:#b91c1c;font-size:14px;margin:6px 0'
    note.setAttribute('role', 'alert')
    note.textContent = message
    field.parentElement.after(note)
    field.setAttribute('aria-invalid', 'true')
    field.setAttribute('aria-describedby', note.id)
  }
  const first = form.elements[Object.keys(errors)[0]]
  if (first) first.focus()
  return Boolean(first)
}

window.validateSteps = function (data, last) {
  for (let i = 1; i <= last; i++) {
    if (Object.keys(errorsFor(data, i)).length) {
      location.replace('step' + i + '.html?check=1')
      return false
    }
  }
  return true
}
