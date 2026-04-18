import Table from "./Table"
import Form from "./Form"

import { useState, useEffect } from "react"

function LinkContainer() {
  const [favLinks, setFavLinks] = useState([])

  // Fetch data from database for the table
  const fetchLinks = async () => {
    try {
      const response = await fetch("/links")
      const data = await response.json()
      setFavLinks(data)
    } catch (error) {
      console.error("Error fetching links:", error)
    }
  }

  useEffect(() => {
    fetchLinks()
  }, [])

  const handleSubmit = async (favLink) => {
    try {
      const response = await fetch("/links", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(favLink),
      })
      fetchLinks()
    } catch (error) {
      console.error("Error adding link:", error)
    }
  }

  const handleUpdate = async (favLink) => {
    try {
      const response = await fetch(`/links/${favLink.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: favLink.name, URL: favLink.url }),
      })
      fetchLinks()
    } catch (error) {
      console.error("Error updating link:", error)
    }
  }

  const handleRemove = async (id) => {
    try {
      const response = await fetch(`/links/${id}`, {
        method: "DELETE",
      })
      fetchLinks()
    } catch (error) {
      console.error("Error deleting link:", error)
    }
  }

  return (
    <div>
      <h1>My Favorite Links</h1>
      <p>Add a new link with a name and URL to the table!</p>
      <Table
        linkData={favLinks}
        updateLink={handleUpdate}
        removeLink={handleRemove}
      />
      <h1>Add New</h1>
      <Form submitNewLink={handleSubmit} /> 
    </div>
  )
}

export default LinkContainer