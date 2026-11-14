import React from 'react'
import {createContext} from 'react'
export const authDataContext = createContext()

function AuthContext({children}) {
  const serverUrl = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";
  let value = {
    serverUrl: serverUrl,
  }
  return (
    <div>
      <authDataContext.Provider value = {value}>
        {children}
      </authDataContext.Provider>
    </div>
  )
}

export default AuthContext
