import React from 'react'
import {Route, Routes} from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import NotFound from './components/NotFound'
import Layout from './components/Layout'

function MainRouter() {
  return (
    <div>
        <Layout />
        <Routes>
            <Route exact path="/" element={<Home />} />
            <Route exact path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </div>
  )
}

export default MainRouter