import { Link } from "react-router-dom"

function TaskCard({ task }) {

  return (
<Link to={`/task/${task.id}`}>
    <div style={{
      border: "2px solid black",
      padding: "10px",
      margin: "10px"
    }}>

      <h2>{task.titre}</h2>

      <p>{task.description}</p>

      <strong>{task.statut}</strong>

    </div>

  </Link>
  )
}

export default TaskCard