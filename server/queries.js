// Connect to Postgres using the node-postgres package
require('dotenv').config()
const { Pool } = require('pg')

const poolConfig = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    }
  : {
      user: process.env.DB_USER,
      host: process.env.DB_HOST,
      database: process.env.DB_NAME,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    }

const pool = new Pool(poolConfig)

// Create all the functions that will be our request handlers in our express server.

// Create a new link in the database
const createLink = (request, response) => {
  const { name, URL } = request.body
  pool.query('INSERT INTO links (name, URL) VALUES ($1, $2) RETURNING *', [name, URL], (error, results) => {
    if (error) {
      throw error
    }
    response.status(201).send(`Link added with ID: ${results.rows[0].id}`)
  })
}

// Read all the data from the database
const getLinks = (request, response) => {
  pool.query('SELECT * FROM links ORDER BY id ASC', (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).json(results.rows)
  })
}

// Update a link in the database
const updateLink = (request, response) => {
  const { id } = request.params
  const { name, URL } = request.body
  pool.query('UPDATE links SET name = $1, URL = $2 WHERE id = $3', [name, URL, id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).send(`Link updated with ID: ${id}`)
  })
}

// Delete a link in the database
const deleteLink = (request, response) => {
  const { id } = request.params
  pool.query('DELETE FROM links WHERE id = $1', [id], (error, results) => {
    if (error) {
      throw error
    }
    response.status(200).send(`Link deleted with ID: ${id}`)
  })
}

module.exports = {
  createLink,
  getLinks,
  updateLink,
  deleteLink,
}