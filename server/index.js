const express = require('express')
const app = express()
const path = require('path')
const db = require('./queries')
const port = process.env.PORT || 9001

// Middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
// Host React app as static files
app.use(express.static(path.resolve(__dirname, '../client/dist')))

// Route to serve the React app
app.get('/', (request, response) => {
  response.sendFile(path.resolve(__dirname, '../client/dist', 'index.html'))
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