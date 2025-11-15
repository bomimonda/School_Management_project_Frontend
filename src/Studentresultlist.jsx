import React from 'react'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  BarChart2,
  Calendar,
  Activity,
  Settings,
  LogOut,
  BellDot,
  Trash2,
  SquarePen,
  Plus,
  Search,
} from "lucide-react";
import { useSelector,useDispatch } from 'react-redux';
import { NavLink } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { Student_Result_id } from './Redux-toolkit/AdminSlice';
const Studentresultlist = () => {
let dispatch=useDispatch()
  let navigate=useNavigate()
  let Studentlist=useSelector((state)=>{
   return state.StudentList
  })

  
 let Student_Result_list=useSelector((state)=>{
     return  state.Student_Result_list
  })
  console.log(Student_Result_list);

//   function Check_id(a){
    
  
//  let Mark=Student_Result_list.filter((val,ind)=>{
//       if (val.Studentid==a) {
//         return val
        
//       }
//   })
//   console.log("pappapa222");
  
//   console.log(Mark);
//   if (Mark.length==0) {
//     dispatch(Student_Result_id({id:a}))
//   }

//   }

  return (
         <>
           <div className="h-[100vh] w-[100%] flex flex-col  pt-[30px]   bg-white">
             <div className="flex bg-white justify-between px-[15px] items-center mb-6">
               <div>
                 <h1 className="text-2xl font-bold">
                    Student Management Result
                 </h1>
                
               </div>
              
             </div>
   
             <div className="overflow-x-auto bg-white rounded-lg shadow-md p-4">
               <h2 className="font-semibold mb-1">
                 Student ({Studentlist.length})
               </h2>
               <p className="text-sm text-gray-400 mb-4">
                 All active Student in the system
               </p>
   
          
               
               <table className="min-w-full bg-white divide-y divide-gray-200">
                 <thead>
                   <tr className="bg-gray-50">
                     {[
                       "Name",
                       "Email",
                       "Class",
                       "Roll No",
                       "Enrollment Date",
                       "Status",

                     ].map((header) => (
                       <th
                         key={header}
                         className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                       >
                         {header}
                       </th>
                     ))}
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-200">
                   {Studentlist.length !== 0
                     ? Studentlist.map((student, idx) => (
                        
                          <tr
                           key={idx}
                           className={idx % 2 === 0 ? "bg-white cursor-pointer" : "bg-gray-50 cursor-pointer" }
                           onClick={()=>{
                            navigate(`/Teacher/${student._id}`)
                              // Check_id(student._id)
                           }}
                         >
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                             {student.Student}
                           </td>
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                             {student.Data[0].email}
                           </td>
                          
                           <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                             {student.Studentclass}
                           </td>
                            <td className=" pl-[20px] py-4 whitespace-nowrap text-[13.5px] text-gray-900" >
                              {student.Data[0].PortalID}
                           </td>
                           <td className="pl-[40px]  py-4 whitespace-nowrap text-sm text-gray-500">
                             {student.Data[0].Enrollment}
                           </td>

                           <td className="px-6 py-4 whitespace-nowrap">
                             <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                               Active
                             </span>
                           </td>
                         
                         </tr>
                         
                       ))
                     : ""}
                 </tbody>
                
               </table>
          
             </div>
           </div>
         </>
  )
}

export default Studentresultlist
