import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function One() {
   const {setUser} = useContext(AppContext);
  return (
    <div>
      one : <button onClick={()=>{setUser("hello")}}>click hello</button>
    </div>
  )
}

export default One
