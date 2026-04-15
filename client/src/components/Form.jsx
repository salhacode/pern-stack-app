import { useState } from "react"

function Form(props) {
  const [name, setName] = useState("")
  const [URL, setUrl] = useState("")

  const handleNameChange = (event) => { 
    console.log(event.target.value)
    setName(event.target.value)
  }

  const handleURLChange = (event) => { 
    console.log(event.target.value)
    setUrl(event.target.value)
  }

  return (
    <form onSubmit={(event) => { 
      event.preventDefault()
      console.log(name, URL) 
      // I need to send it to the LinkContainer.
      props.submitNewLink({name, URL})
      setName("")
      setUrl("")
    }}>
      <label htmlFor="linkName">Link Name:</label>
      <input type="text" id="linkName" name="linkName" onChange={handleNameChange} value={name} required />
      <br />
      <br />
      <label htmlFor="URL">Link URL:</label>
      <input type="text" id="linkURL" name="linkURL" onChange={handleURLChange} value={URL} required />
      <br />
      <br />
      <input type="submit" value="Submit"></input>
    </form>
  )
}

export default Form