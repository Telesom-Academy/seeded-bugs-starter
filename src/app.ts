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
  const { description, amount, category, date } = req.body ?? {}
  if (!description || !amount || !category || !date) {
    res.status(400).json({ error: "description, amount, category and date are required" })
    return
  }
  res.status(201).json(addExpense({ description, amount, category, date }))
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
