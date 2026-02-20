import React from 'react'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

function Two() {
const {user} =useContext(AppContext);

  return (
    <div>
      two : {user}
    </div>
  )
}

export default Two
