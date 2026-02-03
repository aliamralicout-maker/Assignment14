import React from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import Home from '../Home/Home'
import { Outlet } from 'react-router'

export default function Layout() {
return (
    <div>
        <Navbar/>

        <Outlet/>

        <Footer/>
    </div>
)
}
