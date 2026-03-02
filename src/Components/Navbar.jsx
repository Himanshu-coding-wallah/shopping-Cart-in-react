import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-gray-900 text-white px-8 py-4 flex justify-center">
        <div className="flex gap-6">
            <Link className="hover:text-gray-300" to="/">Home</Link>
            <Link className="hover:text-gray-300" to="/cart">Cart</Link>
        </div>

    </div>
  )
}

export default Navbar