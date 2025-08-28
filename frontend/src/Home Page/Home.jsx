import React, { useState } from 'react'
import Create from './Create'

function Home() {

  const [todos, setTodos]=useState([])

  const addTodo=(newTodo)=>{
    setTodos([...todos , newTodo])
  }

  return (
    <div className='max-w-md mx-auto mt-10 p-6  bg-gray-100 rounded-xl shadow-lg'>
      <h1 className='text-2xl font text-center mb-4' >MY TODO LIST </h1>
      <Create addTodo={addTodo}/>
      {
        todos.length ===0 ?(
             <div> <h2 className='text-gray-500'>Empty List</h2> </div>
        ) :

         todos.map((todo , index) => (
          <div className='bg-white p-3 my-2 rounded-lg shadow border-l-4 border-blue-500' key={index}>
              {todo}
          </div>
         ))
      }
    </div>
  )
}

export default Home