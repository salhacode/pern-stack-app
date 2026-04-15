const express = require('express')
const app = express()
const db = require('./queries')
const port = 9001

app.get('/', (req, res) => {
  res.send('Hello from the server!')
})

// CRUD operations

// CREATE - Add data to the database
app.post('/links', db.createLink)

// READ - Get data from the database
app.get('/links', db.getLinks)

// UPDATE - Update data in the database
app.put('/links/:id', db.updateLink)

// DELETE - Delete data from the database
app.delete('/links/:id', db.deleteLink)

// Starting Express on our PORT
app.listen(port, () => {
  console.log(`The app is running on port ${port}`)
})