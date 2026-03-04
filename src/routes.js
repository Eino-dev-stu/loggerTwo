//routes for the application, defines endpoints for counter operations
const express = require("express")
const logger = require("./logger")
const { increaseCounter, resetCounter, getCounter } = require("./counter")
const { log } = require("winston")
const router = express.Router()
// Define routes for counter operations
router.get("/counter-increase", (req, res) => {
  logger.info("[ENDPOINT] GET'/counter-increase'") // Log endpoint
  try {
    const newCount = increaseCounter() // ← this is the core behaviour

    res.status(200).json({
      message: "Counter successfully increased",
      currentCount: newCount,
    })
  } catch (err) {
    logger.error("Error increasing counter", { error: err.message })
    res.status(500).json({ error: "Internal server error" })
  }
})
// Endpoint for resetting the counter
router.get("/counter-reset", (req, res) => {
  logger.info("[ENDPOINT] GET'/counter-reset'") // Log endpoint
  try {
    resetCounter() // ← this is the core behaviour
    const currentCount = getCounter()
    res.status(200).json({
      message: "Counter successfully reset",
      currentCount: currentCount,
    })
  } catch (err) {
    logger.error("Error resetting counter", { error: err.message })
    res.status(500).json({ error: "Internal server error" })
  }
})
// Endpoint for reading the current counter value
router.get("/counter-read", (req, res) => {
  logger.info("[ENDPOINT] GET'/counter-read'") // Log endpoint
  try {
    const currentCount = getCounter() // ← this is the core behaviour

    res.status(200).json({
      message: "Counter value retrieved",
      currentCount: currentCount,
    })
  } catch (err) {
    logger.error("Error reading counter", { error: err.message })
    res.status(500).json({ error: "Internal server error" })
  }
})
module.exports = router
