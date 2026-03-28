
import React from 'react'
import './index.css'
import { createBrowserRouter, createRoutesFromElements, Route,RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import ReactDOM from 'react-dom/client'
import Home from './Pages/Home.jsx'
import About from './Pages/About.jsx'
import Contact from './Pages/Contact.jsx'
import Login from './Pages/Login.jsx'
import Register from './Pages/Register.jsx'
import Movie from './Pages/Movie.jsx'
import Not from './Pages/Not.jsx'


const router =createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
       <Route path="" element={<Home />}></Route>
        <Route path="/about" element={<About />}></Route>
        <Route path="/contact" element={<Contact />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/movie" element={<Movie />}></Route>
         <Route path="*" element={<Not />}></Route>


    </Route>

  )
)

 ReactDOM.createRoot(document.getElementById('root')).render(
  < React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
