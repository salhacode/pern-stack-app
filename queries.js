// Connect to Postgres using the node-postgres package
require('dotenv').config()
const POOL = require('pg').Pool

const pool = new POOL({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
})

// Create all the functions that will be our request handlers in our express server.

// Create a new link in the database
const createLink = (req, res) => {
  const { name, url } = req.body
  pool.query('INSERT INTO links (name, url) VALUES ($1, $2) RETURNING *', [name, url], (error, results) => {
    if (error) {
      throw error
    }
    res.status(201).send(`Link added with ID: ${results.rows[0].id}`)
  })
}

// Read all the data from the database
const getLinks = (req, res) => {
  pool.query('SELECT * FROM links ORDER BY id ASC', (error, results) => {
    if (error) {
      throw error
    }
    res.status(200).json(results.rows)
  })
}

// Update a link in the database
const updateLink = (req, res) => {
  const { id } = req.params
  const { name, url } = req.body
  pool.query('UPDATE links SET name = $1, url = $2 WHERE id = $3', [name, url, id], (error, results) => {
    if (error) {
      throw error
    }
    res.status(200).send(`Link updated with ID: ${id}`)
  })
}

// Delete a link in the database
const deleteLink = (req, res) => {
  const { id } = req.params
  pool.query('DELETE FROM links WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    res.status(200).send(`Link deleted with ID: ${id}`)
  })
}

module.exports = {
  createLink,
  getLinks,
  updateLink,
  deleteLink,
}