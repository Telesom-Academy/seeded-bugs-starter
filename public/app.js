const form = document.querySelector("#expense-form")
const list = document.querySelector("#list")
const monthInput = document.querySelector("#month")
const summaryEl = document.querySelector("#summary")

async function load() {
  const month = monthInput.value
  const [expenses, summary] = await Promise.all([
    fetch(`/api/expenses?month=${month}`).then((r) => r.json()),
    fetch(`/api/summary?month=${month}`).then((r) => r.json()),
  ])

  summaryEl.textContent = `${summary.count} expenses, total $${summary.total}`
  list.innerHTML = ""
  for (const e of expenses) {
    const li = document.createElement("li")
    li.innerHTML = `
      <div>
        <strong>${e.description}</strong>
        <div class="meta">${e.category} · ${e.date}</div>
      </div>
      <div>$${e.amount} <button data-id="${e.id}">Delete</button></div>`
    list.appendChild(li)
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault()
  const data = Object.fromEntries(new FormData(form))
  fetch("/api/expenses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  form.reset()
  load()
})

list.addEventListener("click", async (event) => {
  const id = event.target.dataset.id
  if (!id) return
  await fetch(`/api/expenses/${id}`, { method: "DELETE" })
  load()
})

monthInput.addEventListener("change", load)
load()
