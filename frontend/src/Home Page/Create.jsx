import React, { useState } from 'react'

function Create({addTodo}) {

  const [input , setInput]=useState("")

  const handleSubmit=()=>{
    if (input.trim()!==""){
      addTodo(input)
      setInput("")
    }
  }

  return (
    <div className='flex gap-2 my-4'>

         <input 
            type="text" 
            placeholder='Enter your work ' 
            value={input}
            onChange={(e)=> setInput(e.target.value)}
            className='border border-amber-200 rounded-lg px-3 w-md py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'/>


         <button onClick={handleSubmit}  
         className='bg-blue-500 text-white px-4  py-2 rounded-lg hover:bg-blue-600'
         type='button'>submit</button>
    </div>
  )
}

export default Create