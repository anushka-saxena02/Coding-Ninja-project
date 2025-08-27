import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
function Navbar() {

  return (
  <>
    <nav className="flex items-center justify-evenly px-6 space-x-6 py-4shadow-md bg-white min-w-screen w-full">
    <h1 className=" flex text-2xl font-bold text-orange-500
      m-4 space-x-1">      <img src={logo}  alt='logo' className="h-10 w-10 right"/>
coding<span className="text-black font-light font-sans">ninjas</span></h1>
    <ul className="flex justify-between space-x-6">
      <li className="hover:text-orange-500 cursor-pointer"><Link to="/">Home</Link></li>
      <li className="hover:text-orange-600 cursor-pointer"><Link to="/courses">Job Bootcamp</Link></li>
     <Link to="/certificate"> <li className="hover:text-orange-500 cursor-pointer">IT Certificates</li></Link>
    

    </ul>
   <Link to="/login"> <button className="bg-orange-500 hover:bg-orange-600 
   text-white px-4 py-2 rounded-md space-x-6">Login </button></Link>
    </nav>
    <div>
      
    </div>
    </>
    

  )
}

export default Navbar;