import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/CollectionSlice'

const ResultCard = ({item}) => {


const dispatch = useDispatch()

const addToCollection = (item)=>{

  dispatch(addCollection(item))
  dispatch(addedToast())

}





  return (
    <div className='w-full rounded-xl h-full overflow-hidden  relative'>
<a href={item.url} target="_blank">
  {item.type === 'photo' ?<img src={item.src} alt={item.title}  className='w-full h-full object-cover object-center'  />:''}
  {item.type === 'video' ?<video autoPlay loop muted  src={item.src} alt={item.title}   className='w-full h-full object-cover object-center' />:''}
  {item.type === 'gif' ?<img src={item.src} alt={item.title}   className='w-full h-full object-cover object-center' />:''}

</a>
<div className='absolute bottom-0'><h2 className='p-3 text-xl font-bold capitalize '>{item.title}</h2>
</div>
<button className='absolute bottom-0  right-2 font-bold text-xl m-2 bg-blue-700 rounded-xl cursor-pointer active:scale-95 border-2 border-blue-700 p-2 px-3'  onClick={()=>{
  addToCollection(item)
}}>Save</button>
    </div>
  )
}

export default ResultCard