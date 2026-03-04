const logger = require("./logger")
let counter = 0

function increaseCounter() {
  counter++
  logger.info("[COUNTER] Counter increase ${counter}", {
    newValue: counter,
    timestamp: new Date().toISOString(),
  })
  return counter
}
function getCounter() {
  logger.info("[COUNTER] Counter read ${counter}", {
    value: counter,
    timestamp: new Date().toISOString(),
  })
  return counter
}
function resetCounter() {
  counter = 0
  logger.info("[COUNTER] Counter zeroed ${counter}", {
    timestamp: new Date().toISOString(),
  })
}
module.exports = { increaseCounter, getCounter, resetCounter }
