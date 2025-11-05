import React from 'react'
import Home from './Home'
import About from './About'
import Layout from './Layout'
import { Route , Routes } from 'react-router-dom'


export default function App() {
  return (
    <div>
          <Layout/>
           <Routes >
              <Route path='/home' element={<Home/>} />       
              <Route path='/about' element={<About/>} />  
       </Routes>
       
    </div>
  )
}
