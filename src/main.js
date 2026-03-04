const express = require("express")
const logger = require("./logger")
const routes = require("./routes")
const app = express()
const port = 3000
app.use(express.json())
app.use(routes)
app.use((req, res) => {
  logger.warn(`Unknown route accessed: ${req.method} ${req.url}`)
  res.status(404).send("Not Found")
})
app.get("/", (req, res) => {
  res.send("Hello World!")
})

app.listen(port, () => {
  logger.info(`[MAIN] Server starting on http://localhost:${port}`)
  console.log(`Example app listening on port ${port}`)
})

module.exports = app
