const routes = [
  ['Helsinki', 'Tampere', 179, 295],
  ['Turku', 'Espoo', 151, 265],
  ['Oulu', 'Kuopio', 288, 410],
  ['Lahti', 'Helsinki', 105, 195],
  ['Vaasa', 'Pori', 193, 320],
  ['Jyväskylä', 'Tampere', 150, 260],
]
const states = ['Uusi', 'Vahvistettu', 'Kuljetuksessa', 'Toimitettu', 'Noudossa', 'Peruutettu']
const orders = routes.map((route, index) => ({ id: 1001 + index, route, state: states[index] }))
const get = id => document.getElementById(id)
const dialog = document.querySelector('dialog')
const body = document.querySelector('tbody')
const routeName = ([start, end]) => start + ' → ' + end
const customer = id => 'Demoasiakas ' + String(id - 1000).padStart(2, '0')
let selected

for (const state of states) {
  get('filter').add(new Option(state, state))
  get('status').add(new Option(state, state))
}
routes.forEach((route, index) => get('route').add(new Option(routeName(route), index)))

function render() {
  const query = get('search').value.trim().toLowerCase()
  const filter = get('filter').value
  body.replaceChildren()
  for (const { id, route, state } of orders) {
    const fields = ['#' + id, state, customer(id), routeName(route), route[2] + ' km', route[3] + ',00 €']
    if (filter && state !== filter) continue
    if (!fields.join(' ').toLowerCase().includes(query)) continue
    const row = body.insertRow()
    for (const field of fields) row.insertCell().textContent = field
    row.cells[1].className = 'state state-' + states.indexOf(state)
    const button = document.createElement('button')
    button.className = 'secondary'
    button.textContent = 'Avaa'
    button.setAttribute('aria-label', 'Avaa tilaus ' + id)
    button.onclick = () => edit(orders.find(order => order.id === id))
    row.insertCell().append(button)
  }
  get('empty').hidden = body.rows.length > 0
}

function edit(order) {
  selected = order
  get('heading').textContent = order ? 'Tilaus #' + order.id : 'Uusi testitilaus'
  get('details').textContent = order ? customer(order.id) + ' · ' + routeName(order.route) : ''
  get('routeLabel').hidden = Boolean(order)
  get('status').value = order?.state ?? states[0]
  dialog.showModal()
}

document.querySelector('form').onsubmit = event => {
  event.preventDefault()
  const state = get('status').value
  if (selected) selected.state = state
  else orders.unshift({ id: 1001 + orders.length, route: routes[get('route').value], state })
  get('filter').value = ''
  get('search').value = ''
  render()
  dialog.close()
}
get('cancel').onclick = () => dialog.close()
get('create').onclick = () => edit()
get('search').oninput = render
get('filter').onchange = render
render()
