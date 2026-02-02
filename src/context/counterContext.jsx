import React from 'react'
import { createContext } from 'react'
import { useState } from 'react'

export let counterContext=createContext()
export default function CounterContextProvider(props) {
    let[counter,setCounter]=useState(0);
  return (
   <>
   <counterContext.Provider value={{counter,setCounter}} >
    {props.children}
   </counterContext.Provider>
   </>
  )
}
