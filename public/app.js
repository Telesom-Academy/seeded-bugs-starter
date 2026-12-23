const form = document.querySelector("#expense-form")
const list = document.querySelector("#list")
const monthInput = document.querySelector("#month")
const summaryEl = document.querySelector("#summary")

const money = (n) => `$${Number(n).toFixed(2)}`

async function load() {
  const month = monthInput.value
  const [expenses, summary] = await Promise.all([
    fetch(`/api/expenses?month=${month}`).then((r) => r.json()),
    fetch(`/api/summary?month=${month}`).then((r) => r.json()),
  ])

  summaryEl.textContent = `${summary.count} expenses, total ${money(summary.total)}`
  list.replaceChildren()
  for (const e of expenses) {
    // Bug 5 fix: building the row with innerHTML ran any HTML a user typed in the description
    // (e.g. <img src=x onerror=alert(1)>). textContent always treats it as plain text.
    const li = document.createElement("li")

    const info = document.createElement("div")
    const title = document.createElement("strong")
    title.textContent = e.description
    const meta = document.createElement("div")
    meta.className = "meta"
    meta.textContent = `${e.category} · ${e.date}`
    info.append(title, meta)

    const right = document.createElement("div")
    const del = document.createElement("button")
    del.dataset.id = e.id
    del.textContent = "Delete"
    right.append(`${money(e.amount)} `, del)

    li.append(info, right)
    list.appendChild(li)
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  // Bug 4 fix: without await, load() ran before the server had saved the expense,
  // so the new expense only appeared after a page refresh.
  const res = await fetch("/api/expenses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const { error } = await res.json()
    alert(error)
    return
  }
  form.reset()
  await load()
})

list.addEventListener("click", async (event) => {
  const id = event.target.dataset.id
  if (!id) return
  await fetch(`/api/expenses/${id}`, { method: "DELETE" })
  await load()
})

monthInput.addEventListener("change", load)
load()
