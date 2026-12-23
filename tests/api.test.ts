import request from "supertest"
import { beforeEach, describe, expect, it } from "vitest"
import { app } from "../src/app.js"
import { resetStore } from "../src/store.js"

beforeEach(() => resetStore())

// These tests all pass, even though the app has bugs. Part of your job is to add tests that catch them.
describe("expenses API", () => {
  it("lists all expenses", async () => {
    const res = await request(app).get("/api/expenses")
    expect(res.status).toBe(200)
    expect(res.body).toHaveLength(5)
  })

  it("creates an expense", async () => {
    const res = await request(app)
      .post("/api/expenses")
      .send({ description: "Lunch", amount: 6, category: "food", date: "2027-01-12" })
    expect(res.status).toBe(201)
    expect(res.body.id).toBe(6)
  })

  it("rejects an expense with missing fields", async () => {
    const res = await request(app).post("/api/expenses").send({ description: "Lunch" })
    expect(res.status).toBe(400)
  })

  it("returns 404 when deleting a missing expense", async () => {
    expect((await request(app).delete("/api/expenses/99")).status).toBe(404)
  })
})
