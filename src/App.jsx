import { useState } from 'react'
import './App.css'

function App() {
  const [todos, setTodos]=useState([])
  const [input, setInput]=useState("")

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos,{id: Date.now(),
        text:input, completed:false}])
        setInput('')
      
    }
  }


  return (
    <div className=' flex min-h-screen justify-center items-center bg-indigo-200'>
      <div className='rounded-2xl bg-white p-16 shadow-lg'>
        <h1 className='text-black text-3xl text-center mb-4 text-bold'>Todo App with React</h1>
        <div className='mb-4 flex'>
          <input className='px-3 py-1  text-black bg-blue-200 focus:outline-none rounded-l-lg' 
          value={input} 
          onChange={(e) => setInput(e.target.value)}
          type="text" 
          placeholder='create a div'/>
          <button onClick={addTodo}
          className='text-black bg-blue-300 rounded-r-lg px-4 py-2 hover:bg-blue-600'>Add</button>

        </div>
        <ul className='space-y-3'>
          {todos.map((todo) =>{
            return (
            <li key={todo.id}
            className=' flex  items-center px-3 py-1 rounded-lg justify-between bg-cyan-200 border-b-indigo-300'>
              <input type="checkbox"  checked={todo.completed}
              onChange={() => setTodos(
                todos.map((t) => {
                  return t.id ===todo.id ? {
                    ...t, completed: !t.completed} :t
                })
              )} className='mr-3 h-5 w-5 bg-amber-400'/>
              <span className={`flex ${todo.completed ? "text-gray-400" :"text-gray-800"}`}>
                {todo.text}

              </span>
              <button className=' flex  items-center px-3 py-1 rounded-lg bg-red-200 border-b-indigo-300'
              onClick={() => setTodos(todos.filter((t)=> t.id !=todo.id))}>Delete</button>
              
            </li>
            )
          })}

        </ul>
      </div>

    </div>
   
  )
}

export default App