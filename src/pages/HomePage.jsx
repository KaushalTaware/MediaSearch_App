import React from 'react'
import Searchbar from '../components/Searchbar'
import Tabs from '../components/Tabs'
import ResultGrid from '../components/ResultGrid'
import { useSelector } from 'react-redux'

const HomePage = () => {
  const { query } = useSelector((store) => store.search)
  return (
    <div>
      <Searchbar />
      {
        query !== ''?<>
        <Tabs />
        <ResultGrid />
        </>:''      }
    </div>
  )
}

export default HomePage