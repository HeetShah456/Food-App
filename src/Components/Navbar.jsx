
import React, { useContext, useState, useEffect } from 'react'
import {Link} from "react-router-dom";
import {FaRegUser} from "react-icons/fa"
import Modal from "./Modal.jsx"
import { AuthContext } from "../contexts/AuthProvider";
const Navbar = () => {
  const [isSticky,setSticky]=useState(false);
  const {user} =useContext(AuthContext);
  useEffect(()=>{
    const handleScroll=()=>{
      const offset=window.scrollY;
      if(offset>0)
      {
         setSticky(true);
      }
      else {setSticky(false)}
    }
    window.addEventListener("scroll",handleScroll);
    return ()=>{
      window.removeEventListener("scroll",handleScroll);
    }
  })
  const navItems = (
    <>
      <li><a href="/" className='font-bold text-lg'>Home</a></li>

      <li tabIndex={0}>
        <details>
          <summary className='font-bold text-lg'>Menu</summary>
          <ul className="p-2 bg-base-100 w-40 z-10 text-lg">
            <li ><a href="/menu">ALL</a></li>
            <li><a>Pizza</a></li>
          </ul>
        </details>
      </li>

      <li tabIndex={0}>
        <details>
          <summary className='text-lg font-bold'>Service</summary>
          <ul className="p-2 bg-base-100 w-40 z-10 text-lg">
            <li><a>ONLINE ORDER</a></li>
            <li><a>DINE IN</a></li>
            <li><a>ORDER TRACKING</a></li>
          </ul>
        </details>
      </li>

      <li><a className='text-lg font-bold'>Offers</a></li>
    </>
  )

  return (
    <header className="max-w-screen-2xl container mx-auto bg-yellow">

      <div className="navbar bg-base-100 shadow-sm">

        {/* Navbar Start */}
        <div className="navbar-start">

          {/* Mobile Dropdown */}
          <div className="dropdown">
            <div tabIndex={0} role="button"
              className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </div>

            <ul tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-10 mt-3 w-52 p-2 shadow">
              {navItems}
            </ul>
          </div>

          {/* Logo */}
          <a href="/" className="btn btn-ghost p-0 h-auto min-h-0">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-[100px] h-[75px] object-contain"
            />
          </a>

        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            {navItems}
          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end">
          {/* Search button */}
          <button className="btn btn-ghost btn-circle  lg-flex">
      <svg aria-label="Search" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> </svg>
    </button>
          {/* Cart Button */}
          <div tabIndex={0} role="button"
            className="btn btn-ghost btn-circle mr-3 lg:flex hidden flex-items justify-center">

            <div className="indicator">
              <svg xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor">
                <path strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>

              <span className="badge badge-sm indicator-item">8</span>
            </div>
          </div>

          {/* Call Button */}
          <button onClick={()=>document.getElementById('my_modal_5').showModal()} className="btn bg-red rounded-full px-6 flex items-center gap-2">
            <FaRegUser/>
            Login
          </button>
       <Modal/>
        </div>

      </div>
    </header>
  )
}

export default Navbar
