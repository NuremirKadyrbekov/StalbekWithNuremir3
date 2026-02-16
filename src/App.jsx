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
      <h1>Stalbekk</h1>
    </>
  )
}

export default App
