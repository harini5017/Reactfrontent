import React, { useState } from 'react'

function Counter() {
  const[Count,SetCount]=useState(1)
  const handleadd = () =>{
    SetCount(Count + 1)
  }
  return (
    <div>
      <h1> count - {Count}</h1>
      <button onClick={handleadd}>Add</button>
    </div>
  )
}

export default Counter
