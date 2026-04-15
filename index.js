const express = require('express')
const app = express()
const db = require('./queries')
const port = 9001

app.get('/', (req, res) => {
  res.send('Hello from the server!')
})

// Starting Express on our PORT
app.listen(port, () => {
  console.log(`The app is running on port ${port}`)
})