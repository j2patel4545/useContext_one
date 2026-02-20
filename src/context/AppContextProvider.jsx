import React, { useState } from 'react'
import { AppContext } from './AppContext.js'

function AppContextProvider({children}) {
    const [user,setUser] = useState("digifarm");

  return (
    <AppContext.Provider value={{user,setUser}}>
      {children}
    </AppContext.Provider>
  )
}

export default AppContextProvider
