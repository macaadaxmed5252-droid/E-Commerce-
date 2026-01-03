import React from 'react'
import Header from './Components/Header'
import Home from './pages/Home'
import Product from './pages/Product'
import Blog from './pages/Blog'
import { Routes, Route } from 'react-router-dom'
import ExploreMore from './pages/ExploreMore'
import ViewDetails from './pages/ViewDetails'
import Cart from './pages/Cart'
function App() {
  return (
    <>
      <Header />
      

      <Routes>
        <Route path='/' element={<Home />} /> 
        <Route path='/ExploreMore' element={<ExploreMore />} />
        <Route path='/Product' element={<Product />} />
        <Route path='/Product/:id' element={<ViewDetails />} />
        <Route path='/Blog/:id' element={<ViewDetails />} />
        <Route path='/Blog' element={<Blog />} />
        <Route path='/Cart' element={<Cart />} />

      </Routes>
      
    </>
  )
}

export default App