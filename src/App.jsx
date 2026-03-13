import React,{ useState } from 'react'
import { RouterProvider } from 'react-router-dom'
import route from './Router'



const App=()=> {


  return (
    <>
      <RouterProvider router={route}/>  
    </>
  )
}

export default App
