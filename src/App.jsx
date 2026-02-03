import { useState } from 'react'

import './App.css'
import Home from './Component/Home/Home'
import Blog from './Component/Blog/Blog'

import About from './Component/About/About'
import Layout from './Component/Layout/Layout'
import Error from './Component/Error/Error'

import { createBrowserRouter, RouterProvider } from 'react-router'


export default function App() {



const routing = createBrowserRouter([
    {
      path: '',
      element: <Layout/>,
      children:[
    {
      path: '',
      element: <Home/>
    },
    {
      path: 'blog',
      element: <Blog/>,
    },
    {
      path: 'about',
      element: <About/>
    },
    {
      path: '*',
      element: <Error/>
    },
      ]
    },

  ])


  return (
    <>
    
      <RouterProvider router={routing} />
    </>
  )
}


