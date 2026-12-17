import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../Components/Navbar.jsx'
import "../App.css"
import Footer from '../Components/Footer.jsx'
const Main = () => {
  return (
    <>
    <Navbar/>
   <div className="min-h-screen"> <Outlet/> </div>
    <Footer/>
    </>
  )
}

export default Main
