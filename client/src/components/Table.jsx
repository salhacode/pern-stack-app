/* Responsible for rendering the head of our table with the appropriate columns. */  
function TableHeader() {
  return (
    <thead>
      <tr>
        <th>Name</th>
        <th>URL</th>
        <th>Actions</th>
      </tr>
    </thead>
  )
}
 
/* Responsible for rendering the data for our table. */
const TableBody = (props) => { 
  // We use Array.map to create table rows from LinkData passed via props.
  const rows = props.linkData.map((row) => {
    return (
      <tr key={row.id}>
        <td>{row.name}</td>
        <td><a href={row.url}>{row.url}</a></td>
        <td>
          <button 
            type="button"
            onClick={() => {
              const newName = prompt("Enter a new name for the link:", row.name)
              const newURL = prompt("Enter a new URL for the link:", row.url)
              if (newName && newURL) {
                props.updateLink({ id: row.id, name: newName, url: newURL })
              }
            }}
          >
            Update
          </button>{" "}
          <button 
            type="button" 
            onClick={() => {
              if (confirm("Are you sure you want to delete this link?")) {
                props.removeLink(row.id)
              }
            }}
          >
            Delete
          </button>
        </td>
      </tr>
    )
  })

  return <tbody>{rows}</tbody>
}

function Table(props) {
  return (
    <table>
      <TableHeader />
      <TableBody
        linkData={props.linkData}
        updateLink={props.updateLink}
        removeLink={props.removeLink}
      />    
    </table>
  )
}

export default Table