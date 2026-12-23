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
  // Bug 1 fix: getMonth() counts from 0 (January = 0), so comparing it with "01" picked the next month.
  // Dates are stored as "YYYY-MM-DD" text, so comparing the "YYYY-MM" prefix is simpler and has no time-zone surprises.
  return expenses.filter((e) => e.date.startsWith(`${month}-`))
}

export function addExpense(input: Omit<Expense, "id">) {
  const expense = { id: nextId++, ...input }
  expenses.push(expense)
  return expense
}

export function deleteExpense(id: number) {
  // Bug 3 fix: splice takes an array position, not an id. Find the position of the expense with this id first.
  const index = expenses.findIndex((e) => e.id === id)
  if (index === -1) return false
  expenses.splice(index, 1)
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
  // Round to cents: adding decimals like 0.1 + 0.2 gives 0.30000000000000004
  const round = (n: number) => Math.round(n * 100) / 100
  for (const key in byCategory) byCategory[key] = round(byCategory[key])
  return { total: round(total), byCategory, count: items.length }
}
