import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
     <nav className='container relative bg-white-100 maincolor py-4 shadow-xl'>
      <Link className='text-3xl font-bold' to="/">PropertyDekho</Link>
    </nav>
  )
}

export default Navbar
