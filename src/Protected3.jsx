import React from 'react'
import { Navigate, NavLink, Outlet,useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
 import axios from "axios";
 import { useEffect,useState } from 'react';
 import { Token_verify,Student_Attendence ,Attendance_Get,Student_Attendence_Get} from './Redux-toolkit/AdminSlice';
const Protected3 = () => {
let dispatch=useDispatch()
  const [date, setDate] = useState(`${new Date().getDate()}-${new Date().getMonth()+1}-${new Date().getFullYear()}`);
 const token = localStorage.getItem("Token11");
 let Role11=localStorage.getItem("Role11")

   



    let Bio=useSelector((state)=>{
    return state.Bio
  })

  console.log(Bio);

console.log(token);


   let Studentlist=useSelector((state)=>{
    return state.StudentList
  })
  console.log("Bio");
  
  console.log(Studentlist);



useEffect(() => {

if (token!==""&& Role11=="Student") {
    dispatch(Token_verify())
}










}, [])


useEffect(() => {
  


if (Bio.Name!==""&&Studentlist.length==0) {
      dispatch(Student_Attendence_Get(Bio))
}


    // if (Bio.Name!==""&&Studentlist.length==0) {
    //     dispatch(Attendance_Get({Teacher1:Bio.Name,date,email:Bio.email}))
    // }




  return () => {
    
  }
}, [Bio])





    if (Role11=="Student"&&token!=="") {
         return <Outlet/>
    }else{
       return   <Navigate to={'/'}/>
    }


  



}

export default Protected3
