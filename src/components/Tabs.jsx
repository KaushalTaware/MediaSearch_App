import React from 'react'
import { useDispatch,useSelector } from 'react-redux'
import { setActiveTab } from '../redux/features/SearchSlice'

const Tabs = () => {
  const tabs = ["Images","Videos","Gifs"]
  const dispatch = useDispatch()
  const activeTab = useSelector((state)=>state.search.activeTab)
  return (
    <div className='flex items-center justify-center flex-wrap gap-8 m-2 p-3'>
      {tabs.map((tab,idx)=>(
        <button key={idx}className={`${activeTab===tab?'bg-blue-500 scale-130':'bg-gray-500 scale-100'} transition-all text-xl m-2 p-2 border-2 active:scale-95 cursor-pointer rounded-md uppercase`} onClick={()=>{
          dispatch(setActiveTab(tab))
        }} >{tab}</button>
      ))}

    </div>
  )
}

export default Tabs