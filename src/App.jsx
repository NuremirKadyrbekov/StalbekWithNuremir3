import { useState } from 'react'
import './App.css'

function App() {

  const [newTask, setNewTask] = useState('')
  const [tasks , setTasks] = useState([])

  const addTodo = () =>{
    

    setTasks([...tasks,newTask]) 
    setNewTask('')
  }

  

  return (
    <>
      <div>
        <div style={{ gap: '10px', display: 'flex' }}>
          <input value={newTask} onChange={(i) => { setNewTask(i.target.value) }} type="text" />
          <button onClick={addTodo}>Add</button>
        </div>
        <ul>
          {tasks.map((task)=>(
            <li>{task}</li> 
          ))}
        </ul>
      </div>
    </>
  )
}

export default App
