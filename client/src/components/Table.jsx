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
  const rows = props.linkData.map((row, index) => {
    return (
      <tr key={index}>
        <td>{row.name}</td>
        <td>
          <a href={row.URL}>{row.URL}</a>
        </td>
        <td>
          <button onClick={() => props.removeLink(index)}>Delete</button>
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
      <TableBody linkData={props.linkData} removeLink={props.removeLink} />    
    </table>
  )
}

export default Table