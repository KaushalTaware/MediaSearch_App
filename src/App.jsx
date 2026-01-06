import React from 'react'
import HomePage from './pages/HomePage'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import CollectionPage from './pages/CollectionPage'
import { ToastContainer } from 'react-toastify'


const App = () => {
  return (
    <div className='min-h-screen w-full bg-gray-900 text-white'>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/collection' element={<CollectionPage />} />

      </Routes>
      <ToastContainer />

    </div>
  )
}

export default App