// Few tests for the counter API using Mocha and Chai
const request = require("supertest")
const chai = require("chai")
const expect = chai.expect

const app = require("../src/main")

describe("Tally Counter REST API", function () {
  // Reset counter before each test to have same state
  beforeEach(function () {
    const { resetCounter } = require("../src/counter")
    resetCounter()
  })

  // Test initial state of counter
  it("GET /counter-read - should return current count (initially 0)", async function () {
    const res = await request(app)
      .get("/counter-read")
      .expect("Content-Type", /json/)
      .expect(200)

    expect(res.body).to.have.property("currentCount", 0)
    expect(res.body).to.have.property("message")
  })
  // Test increasing the counter
  it("GET /counter-increase - should increase counter and return new value", async function () {
    const res = await request(app)
      .get("/counter-increase")
      .expect("Content-Type", /json/)
      .expect(200)

    expect(res.body).to.have.property("currentCount", 1)
    expect(res.body.message).to.include("increased")
  })
  // Test that counter keeps state across requests
  it("Multiple increases - counter should keep state across requests", async function () {
    await request(app).get("/counter-increase") // → 1
    await request(app).get("/counter-increase") // → 2

    const res = await request(app).get("/counter-read").expect(200)

    expect(res.body.currentCount).to.equal(2)
  })
  // Test resetting the counter
  it("GET /counter-reset - should reset to 0", async function () {
    // First increase a few times
    await request(app).get("/counter-increase")
    await request(app).get("/counter-increase")

    const res = await request(app).get("/counter-reset").expect(200)

    expect(res.body.currentCount).to.equal(0)

    // Verify reset
    const after = await request(app).get("/counter-read")
    expect(after.body.currentCount).to.equal(0)
  })

  //  check 404 on unknown route
  it("should return 404 for unknown route", async function () {
    await request(app).get("/does-not-exist").expect(404)
  })
})
