import request from "supertest"
import { beforeEach, describe, expect, it } from "vitest"
import { app } from "../src/app.js"
import { resetStore } from "../src/store.js"

beforeEach(() => resetStore())

// One test per server-side bug, so it can never come back unnoticed
describe("regressions", () => {
  it("bug 1: filtering by January returns January expenses", async () => {
    const res = await request(app).get("/api/expenses?month=2027-01")
    expect(res.body.map((e: { description: string }) => e.description)).toEqual(["Groceries", "Bus pass", "Electricity"])
  })

  it("bug 2: amounts sent as text are stored as numbers and totals add up", async () => {
    await request(app).post("/api/expenses").send({ description: "Lunch", amount: "6", category: "food", date: "2027-02-12" })
    const res = await request(app).get("/api/summary?month=2027-02")
    expect(res.body).toEqual({ total: 20.5, byCategory: { food: 10.5, bills: 10 }, count: 3 })
  })

  it("bug 2: rejects amounts that aren't positive numbers", async () => {
    for (const amount of ["abc", "-5", "0"]) {
      const res = await request(app).post("/api/expenses").send({ description: "X", amount, category: "food", date: "2027-02-12" })
      expect(res.status).toBe(400)
    }
  })

  it("bug 3: deleting an expense deletes that expense", async () => {
    await request(app).delete("/api/expenses/2")
    const res = await request(app).get("/api/expenses")
    expect(res.body.map((e: { id: number }) => e.id)).toEqual([1, 3, 4, 5])
  })
})
