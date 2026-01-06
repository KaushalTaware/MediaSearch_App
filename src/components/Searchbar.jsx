import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/SearchSlice'


const Searchbar = () => {

  const dispatch = useDispatch()

  const [search, setSearch] = useState('')
  const submitHandler = (e)=>{
e.preventDefault()

dispatch(setQuery(search))
setSearch('')
  }
  return (
    <div>
      <form onSubmit={(e)=>{
submitHandler(e)
      }}   className='flex items-center justify-center gap-4'>
        <input value={search} onChange={(e)=>{
setSearch(e.target.value)
        }} type="text" required placeholder='Search Anything...' className='w-full  m-4 text-xl p-3 border-2 outline-none rounded ' />
        <button className='p-3 text-xl px-5 border-2 outline-none rounded mr-5 cursor-pointer active:scale-95 bg-green-900'>Search</button>
      </form>
    </div>
  )
}

export default Searchbar