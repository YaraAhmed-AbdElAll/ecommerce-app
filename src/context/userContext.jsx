import React from 'react'
import { createContext } from 'react'
import { useState } from 'react';

export let userContext=createContext();
export default function UserContextProvider(props) {
    let[islogin,setlogin]=useState(null)
  return (
    <userContext.Provider value={{ islogin, setlogin}}>
    {props.children}
  </userContext.Provider>
  )
}
