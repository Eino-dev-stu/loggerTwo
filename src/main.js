//main for the application, sets up Express server and routes
const express = require("express")
const logger = require("./logger")
const routes = require("./routes")
const app = express()
const port = 3000
app.use(express.json())
// Use the routes defined in routes.js
app.use(routes)
// 404 handler for unknown routes
app.use((req, res) => {
  logger.warn(`Unknown route accessed: ${req.method} ${req.url}`)
  res.status(404).send("Not Found")
})
app.get("/", (req, res) => {
  res.send("Hello World!")
})
// Start the server
app.listen(port, () => {
  // Log server start with structured logging
  logger.info(`[MAIN] Server starting on http://localhost:${port}`)
  console.log(`Example app listening on port ${port}`)
})

module.exports = app
