import { useState, useEffect } from "react"
import TaskCard from "../components/TaskCard"
import TaskForm from "../components/TaskForm"

function Dashboard() {

  const [tasks, setTasks] = useState(() => {

    const savedTasks =
      localStorage.getItem("taskflow_data")

    return savedTasks
      ? JSON.parse(savedTasks)
      : []

  })

  function addTask(nouvelleTache) {

    setTasks((prevTasks) => [
      ...prevTasks,
      nouvelleTache
    ])
  }

  useEffect(() => {

    localStorage.setItem(
      "taskflow_data",
      JSON.stringify(tasks)
    )

  }, [tasks])

  return (
    <div>

      <h1>Dashboard</h1>

      <TaskForm onAddTask={addTask} />

      {
        tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
          />
        ))
      }

    </div>
  )
}

export default Dashboard