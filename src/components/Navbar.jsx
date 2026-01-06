import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='w-full h-14 flex items-center px-4  justify-between  bg-blue-950'>
      <h2 className='font-medium text-2xl'>MediaSearch</h2>
      <div>
        <Link className='mr-8 font-bold  border-2 rounded bg-blue-600 px-3 py-2 ' to={"/"}>Home</Link>
        <Link className='mr-1 font-bold  border-2 rounded bg-blue-600 px-3 py-2' to={"/collection"}>Collection</Link>
      </div>

    </div>
  )
}

export default Navbar