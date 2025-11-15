import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

const Layout = () => {
  return (
    <div>
       <div className="h-[100vh] flex w-[100%] bg-amber-300">
        <div className="one w-[250px]">
          <Sidebar />
        </div>
        <div className="two w-[85%]">
            <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default Layout
