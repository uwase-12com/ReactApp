import React, { useState } from 'react'
import { useEffect } from 'react'

const Counter = () => {
const [Data , Counter] = useState(0)
// useEffect(()=>{
//     alert('Button clicked!')
// },[count])


  return (
    <div>
      <h1>Create you counter app</h1>
      <p>Count : {Data}</p>
      <button onClick={()=>Counter(Data+1)}>increase</button>
       <button onClick={()=>Counter(Data-1)}>Decrease</button>
        <button onClick={()=>Counter(0)}>Reset</button>
      

    </div>
  )
}



export default Counter
