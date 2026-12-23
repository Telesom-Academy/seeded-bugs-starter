export type Expense = {
  id: number
  description: string
  amount: number
  category: string
  date: string // "YYYY-MM-DD"
}

const seed: Expense[] = [
  { id: 1, description: "Groceries", amount: 32.5, category: "food", date: "2027-01-03" },
  { id: 2, description: "Bus pass", amount: 15, category: "transport", date: "2027-01-05" },
  { id: 3, description: "Electricity", amount: 40, category: "bills", date: "2027-01-20" },
  { id: 4, description: "Coffee with Hodan", amount: 4.5, category: "food", date: "2027-02-02" },
  { id: 5, description: "Phone credit", amount: 10, category: "bills", date: "2027-02-10" },
]

export let expenses: Expense[] = structuredClone(seed)
let nextId = seed.length + 1

export function resetStore() {
  expenses = structuredClone(seed)
  nextId = seed.length + 1
}

export function listExpenses(month?: string) {
  if (!month) return expenses
  // month is "YYYY-MM"
  const [year, monthNumber] = month.split("-").map(Number)
  return expenses.filter((e) => {
    const d = new Date(e.date)
    return d.getFullYear() === year && d.getMonth() === monthNumber
  })
}

export function addExpense(input: Omit<Expense, "id">) {
  const expense = { id: nextId++, ...input }
  expenses.push(expense)
  return expense
}

export function deleteExpense(id: number) {
  if (!expenses.some((e) => e.id === id)) return false
  expenses.splice(id, 1)
  return true
}

export function summary(month?: string) {
  const items = listExpenses(month)
  let total = 0
  const byCategory: Record<string, number> = {}
  for (const e of items) {
    total += e.amount
    byCategory[e.category] = (byCategory[e.category] ?? 0) + e.amount
  }
  return { total, byCategory, count: items.length }
}
