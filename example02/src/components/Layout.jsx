import React from 'react'
import { Link } from 'react-router-dom'

function Layout() {
  return (
    <div>
        <h1>Welcome</h1>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About Me</Link>
            <Link to="/projects">Projects</Link>
        </nav>
    </div>
  )
}

export default Layout