import { useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Home from './Components/Home/Home'
import About from './Components/Home/About/About'
import Layout from './Components/Layout/Layout'
import Products from './Components/Products/Products'
import Categories from './Components/Categories/Categories'

let x = createBrowserRouter([
 {path:"" , element:<Layout/>, children:[
  {index:true , element:<Home/>},
  {path:"about" , element:<About/>},
{path:"products", element:<Products/>},
{path:"categories", element:<Categories/>}
 ]}
],{basename:"/Fashion"})


function App() {


  return (
    
    <>
<RouterProvider router={x} ></RouterProvider>

    </>
  )
}

export default App
