import React, { useState, useEffect } from "react";
import { FaUserFriends, FaEdit, FaTrash } from "react-icons/fa";
import { information } from "./Data";
import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { SelectedField,ParticularForm,Update, Student_filter_Class ,Class_Student} from "./Redux-toolkit/AdminSlice";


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
import { Teacher_Data_Load,Student_Data_Load,Class_Data_Load,Class_Data_Delete,Teacher_Data_Delete,Student_Data_Delete } from './Redux-toolkit/AdminSlice';
import PaymentRecords from "./Payment";
import FeeManagement from "./Fee";
import Student from "../../Server/Model/Student";

const ClassManagement = () => {
  let dispatch = useDispatch();

  let Student_Class_Name=useSelector((state)=>{
     return state.Student_Class
  })

  let Management = useSelector((state) => {
    return state.Management;
  });

  let Teacher=useSelector((state)=>{
    return state.Teacher
  })
  console.log(Teacher);

  let Class=useSelector((state)=>{
    return state.Class
  })
console.log("Class");

  console.log(Class);





    let Student1=useSelector((state)=>{
    return state.Student
  })
  console.log(Student1);
  
  
  
  let location = useLocation();

  console.log(location.pathname);
  
  let role1 = location.pathname
  let role2=location.pathname.replace('/Dashboard/',"").trim()
  console.log(role2);
  
  let b = Management.filter((val, ind) => {
    return val.role == role2;
  });

  let a = useSelector((state, action) => {
    return state.Field;
  });



    useEffect(() => {
     dispatch(Teacher_Data_Load())
    dispatch(Class_Student({Class:"Class  1",reason:"Student"}))
      
    
     dispatch(Class_Data_Load())

    return () => {
     
    }
  }, [])

  useEffect(() => {
    dispatch(SelectedField(b));
   

    return () => {};
  }, [location]);


  console.log(Student_Class_Name);
  

  if (role1 == "/Dashboard/Class") {
    return (
      <div className="p-6 bg-white min-h-screen">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">
              {`${a.length !== 0 ? a[0].role : ""}`} Management
            </h1>
            <p className="text-gray-500">
              Manage {a.length !== 0 ? a[0].role : ""} , assignments, and
              capacity
            </p>
          </div>
          <button
            onClick={() => {
             
              dispatch(ParticularForm({
                checked:true,
                role:a[0].role
              }))
            }}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-sm flex items-center gap-2"
          >
            <Plus size={16} /> Add {a.length !== 0 ? a[0].role : ""}
          </button>
        </div>
        <h2 className="font-semibold mb-1">
          {a.length !== 0 ? a[0].role : 0} (
          {Class.length !== 0 ? Class.length : 0})
        </h2>
        <p className="text-sm text-gray-400 mb-4">
          All active {a.length !== 0 ? a[0].role : ""} in the system
        </p>
        {/* Table Container */}
        <div className="bg-white p-5 rounded shadow-md">
          {/* Search */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder={`Search ${a.length !== 0 ? a[0].role : ""}`}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded bg-gray-100 focus:outline-none"
            />
            <span className="absolute left-3 top-[13px] flex items-center text-gray-400">
              <Search size={16} />
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-gray-500 border-gray-400   border-b">
                  <td className="py-2">Class</td>
                  {/* <td className="py-2">Grade</td> */}
                  <td className="py-2">Homeroom</td>
                  <td className="py-2">Teacher</td>
                  <td className="py-2 ">Enrollment</td>
                  <td className="py-2 ">Academic Year</td>
                  {/* <td className="py-2 ">Term</td> */}
                  <td className="py-2 ">Actions</td>
                </tr>
              </thead>
              <tbody>
                {Class.length !== 0
                  ? Class.map((item, index) => {
                      const percentage = (3 / item.capacity) * 100;

                      let w=Teacher.filter((val,ind)=>{
                           return val._id==item.Data[0].ClassteacherName
                      })
                      console.log("w");
                      
                      console.log(w);
                      
                      return (
                        <tr
                          key={index}
                          className=" border-b-[1px] cursor-pointer text-[12.5px] border-gray-400 hover:bg-gray-50"
                        >
                          <td className="py-3">{item.ClassName}</td>
                          {/* <td className="py-3">{item.grade}</td> */}
                          <td className="py-3">{item.Data[0].Homeroom}</td>
                          <td className="py-3">{w.length>0?w[0].Name:"NaN"}</td>
                          <td className="py-3">
                            <div className="flex items-center gap-2">
                              <FaUserFriends className="text-gray-500" />
                              <span>
                                {3}/{item.capacity}
                              </span>
                              <div className="w-24 h-2 bg-gray-200 rounded overflow-hidden">
                                <div
                                  className="h-full bg-blue-600"
                                  style={{ width: `${percentage}%` }}
                                ></div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3">{item.Data[0].Academicyear}-{+item.Data[0].Academicyear+1}</td>
                          {/* <td className="py-3">{item.term}</td> */}
                          <td className="py-3">
                            <div className="flex gap-2">
                              <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                                <SquarePen
                                onClick={()=>{
                                  dispatch(Update({data:item,role:"Class"}))
                                }}
                                  size={16}
                                  className="text-gray-600"
                                />
                              </button>
                              <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                                <Trash2 onClick={()=>{
                                  dispatch(Class_Data_Delete({id:item._id}))
                                }} size={16} className="text-gray-600" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  : ""}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  } else if (role1 == "/Dashboard/Teacher") {
    return (
      <div className="h-[100vh] w-[100%] flex flex-col  pt-[30px]   bg-white">
        <div className="flex bg-white justify-between px-[15px] items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">
              {`${a.length !== 0 ? a[0].role : ""}`} Management
            </h1>
            <p className="text-gray-500">
              Manage {a.length !== 0 ? a[0].role : ""} , assignments, and
              capacity
            </p>
          </div>
          <button
            onClick={() => {
             
               dispatch(ParticularForm({
                checked:true,
                role:a[0].role
              }))
            }}
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-sm flex items-center gap-2"
          >
            <Plus size={16} /> Add {a.length !== 0 ? a[0].role : 0}
          </button>
        </div>

        <div className="overflow-x-auto bg-white rounded-lg shadow-md p-4">
          <h2 className="font-semibold mb-1">
            {a.length !== 0 ? a[0].role : 0} (
            {Teacher.length !== 0 ? Teacher.length : 0})
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            All active {a.length !== 0 ? a[0].role : ""} in the system
          </p>

          {/* Search */}
          <div className="relative mb-4">
            <input
              type="text"
              placeholder={`Search ${a.length !== 0 ? a[0].role : ""}`}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded bg-gray-100 focus:outline-none"
            />
            <span className="absolute left-3 top-[13px] flex items-center text-gray-400">
              <Search size={16} />
            </span>
          </div>
          <table className="min-w-full text-left text-sm text-gray-600">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Email</th>
                <th className="py-2 px-3">Subject</th>
                <th className="py-2 px-3">Department</th>
                <th className="py-2 px-3">Hire Date</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {Teacher.length !== 0
                ? Teacher.map((teacher) => (
                    <tr
                      key={teacher.id}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-3">{teacher.Name}</td>
                      <td className="py-3 px-3">{teacher.email}</td>
                      <td className="py-3 px-3">{teacher.Teacherinfo[0].Subject}</td>
                      <td className="py-3 px-3">{teacher.Teacherinfo[0].Department}</td>
                      <td className="py-3 px-3">{teacher.Teacherinfo[0].hireDate}</td>
                      <td className="py-3 px-3">
                        <span className="inline-block px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                             Active
                        </span>
                      </td>
                      <td className="py-3 px-3 flex gap-2">
                        <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                          <SquarePen
                                                          onClick={()=>{
                                  dispatch(Update({data:teacher,role:"Teacher"}))
                                }}
                          size={16} className="text-gray-600" />
                        </button>
                        <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                          <Trash2   onClick={()=>{
                            dispatch(Teacher_Data_Delete({id:teacher._id}))
                          }} size={16} className="text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))
                : ""}
            </tbody>
          </table>
        </div>
      </div>
    );
  } else if (role1 == "/Dashboard/Student") {
    return (
      <>
        <div className="h-[100vh] w-[100%] flex flex-col  pt-[30px]   bg-white">
          <div className="flex bg-white justify-between px-[15px] items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold">
                {a.length !== 0 ? a[0].role : ""} Management
              </h1>
              <p className="text-gray-500">
                Manage {a.length !== 0 ? a[0].role : ""} , assignments, and
                capacity
              </p>
            </div>
            <button
              onClick={() => {
              
 dispatch(ParticularForm({
                checked:true,
                role:a[0].role
              }))

              }}
              className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800 text-sm flex items-center gap-2"
            >
              <Plus size={16} /> Add {a.length !== 0 ? a[0].role : ""}
            </button>
          </div>

          <div className="overflow-x-auto bg-white rounded-lg shadow-md p-4">
            <h2 className="font-semibold mb-1">
              {a.length !== 0 ? a[0].role : 0} (
              {Student1.length !== 0 ? Student1.length : 0})
            </h2>
            <p className="text-sm text-gray-400 mb-4">
              All active {a.length !== 0 ? a[0].role : ""} in the system
            </p>

            {/* Search */}
            <div className="relative mb-4 flex justify-between pr-[40px] ">

              <input
                type="text"
                placeholder={`Search ${a.length !== 0 ? a[0].role : ""}`}
                className="w-[300px] pl-10 pr-4 py-2 border border-gray-200 rounded bg-gray-100 focus:outline-none"
              />
              <span className="absolute left-3 top-[13px] flex items-center text-gray-400">
                <Search size={16} />
              </span>
                           <select
                           value={Student_Class_Name}
                                      name=""
                                      onChange={(e)=>{
                                          dispatch(Student_filter_Class(e.target.value))
                                          dispatch(Class_Student({Class:e.target.value,reason:"Student"}))
                          
                                      }}
                                      className="pr-[40px] h-[30px] border-[2px] rounded-[6px] border-black pl-[10px]"
                                      id=""
                                    >
                                    {



                                     
                                      Class.map((val,ind)=>{
                                      
                                        
                                        return (
                                          <option value={val.ClassName}>
                                              {val.ClassName}
                                          </option>
                                        )
                                      })
                                     
                                    }
                                      {/* <option value="Class  1">Class 1</option>
                                       <option value="Class  2">Class 2</option>
                                        <option value="Class  3">Class 3</option>
                                          <option value="Class  4">Class 4</option>
                                       <option value="Class  5">Class 5</option>
                                        <option value="Class  6">Class 6</option>
                                          <option value="Class  7">Class 7</option>
                                       <option value="Class  8">Class 8</option>
                                        <option value="Class  9">Class 9</option>
                                          <option value="Class  10">Class 10</option> */}
                                      
                          
                                    </select>
             
            </div>
            <table className="min-w-full bg-white divide-y divide-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  {[
                    "Name",
                    "Email",
                    "Class",
                    "Enrollment Date",
                    "Status",
                    "Actions",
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
                {Student1.length !== 0
                  ? Student1.map((student, idx) => (
                      <tr
                        key={idx}
                        className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}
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
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {student.Data[0].Enrollment}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                            Active
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                            <SquarePen                                                            onClick={()=>{
                                  dispatch(Update({data:student,role:"Student"}))
                                }} size={16} className="text-gray-600" />
                          </button>
                          <button className="p-2 rounded bg-gray-100 hover:bg-gray-200">
                            <Trash2 onClick={()=>{
                            dispatch(Student_Data_Delete({id:student._id}))
                          }}    size={16} className="text-gray-600" />
                          </button>
                        </td>
                      </tr>
                    ))
                  : <td className="h-[300px]  flex justify-center m-auto  items-center ">
                   <p className="text-[35px] text-blue-500 font-semibold absolute left-[50%] text-center m-auto ">
                      Not Found
                   </p>
                    </td>}
              </tbody>
            </table>
          </div>
        </div>
      </>
    );
  } else if(role1=="/Dashboard/Fee"){
   return(
    <FeeManagement/>
   )
  }
};

export default ClassManagement;
