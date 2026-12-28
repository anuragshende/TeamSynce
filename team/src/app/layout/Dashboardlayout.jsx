import React from 'react'
import { Outlet } from 'react-router-dom'

const Dashboardlayout = () => {
  return (
    <div>
        <h1>This is a Navbar</h1>
        <Outlet></Outlet>
    </div>
  )
}

export default Dashboardlayout