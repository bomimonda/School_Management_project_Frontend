import React from 'react'
import AddClassModal from './Classform'
import ClassManagement from './AdminClass'
import { useState } from 'react'

const Admin = () => {
 
  return (
    <div>
           
       
        <div className="two h-[100vh] w-[100%]">
          <AddClassModal />
          <ClassManagement  />
        </div>
      
    </div>
  )
}

export default Admin
