import express from "express"
import { addExpense, deleteExpense, listExpenses, summary } from "./store.js"

export const app = express()

app.use(express.json())
app.use(express.static("public"))

app.get("/api/expenses", (req, res) => {
  const month = typeof req.query.month === "string" ? req.query.month : undefined
  res.json(listExpenses(month))
})

app.post("/api/expenses", (req, res) => {
  const { description, category, date } = req.body ?? {}
  // Bug 2 fix: HTML forms send every value as text, so amount arrived as "6" and the summary
  // did 0 + "6" + "4.5" = "064.5". Convert it to a number here and reject anything that isn't a positive number.
  const amount = Number(req.body?.amount)
  if (!description || !category || !date) {
    res.status(400).json({ error: "description, amount, category and date are required" })
    return
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    res.status(400).json({ error: "amount must be a positive number" })
    return
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    res.status(400).json({ error: "date must look like YYYY-MM-DD" })
    return
  }
  res.status(201).json(addExpense({ description: String(description), amount, category: String(category), date }))
})

app.delete("/api/expenses/:id", (req, res) => {
  const ok = deleteExpense(Number(req.params.id))
  if (!ok) {
    res.status(404).json({ error: "Expense not found" })
    return
  }
  res.status(204).end()
})

app.get("/api/summary", (req, res) => {
  const month = typeof req.query.month === "string" ? req.query.month : undefined
  res.json(summary(month))
})
