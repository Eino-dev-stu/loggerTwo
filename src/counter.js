// counter for keeping state of the count across requests
const logger = require("./logger")
let counter = 0

function increaseCounter() {
  counter++
  // Log the counter increase with structured logging
  logger.info(`[COUNTER] Counter increase ${counter}`, {
    newValue: counter,
    timestamp: new Date().toISOString(),
  })
  return counter
}
function getCounter() {
  // Log the counter read with structured logging
  logger.info(`[COUNTER] Counter read ${counter}`, {
    value: counter,
    timestamp: new Date().toISOString(),
  })
  return counter
}
function resetCounter() {
  counter = 0
  // Log the counter reset with structured logging
  logger.info(`[COUNTER] Counter zeroed ${counter}`, {
    timestamp: new Date().toISOString(),
  })
  return counter
}
module.exports = { increaseCounter, getCounter, resetCounter }
