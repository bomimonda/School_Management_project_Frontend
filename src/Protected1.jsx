import React from 'react'
import { Navigate, NavLink, Outlet,useNavigate } from 'react-router-dom'
import { useSelector,useDispatch } from 'react-redux'
 import axios from "axios";
 import { useEffect } from 'react';
 import { Token_verify } from './Redux-toolkit/AdminSlice';

const Protected1 = () => {
let dispatch=useDispatch()

 const token = localStorage.getItem("Token11");
 let Role11=localStorage.getItem("Role11")

   



// let Bio=useSelector((state)=>{
// return state
// })

// console.log(Bio.Bio);

console.log(token);


    let Bio=useSelector((state)=>{
    return state.Bio
  })

  console.log(Bio);
  


useEffect(() => {

if (token!==""&&Role11=="Admin"&&token!==null) {
    dispatch(Token_verify())
}




}, [])



    if (Role11=="Admin"&&token!=="") {
         return  <Outlet/>
    }else{
       return   <Navigate to={'/'}/>
    }

    // if (Role11=="Student"&&token!==""&&token!==null) {
    //     return  <Outlet/>
    // }
    // else if(Role11=="Teacher"&&token!==""&&token!==null){
    //      return <Navigate to={"/Teacher"}/>
    // }else{
    //    return   <Navigate to={'/'}/>
    // }


  




//    return token!==""?<Outlet/>:<Navigate to={'/'}/>
}

export default Protected1
