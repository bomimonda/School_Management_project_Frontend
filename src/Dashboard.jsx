import React from 'react';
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
  LogOut ,
  BellDot
} from "lucide-react";
import { useSelector } from 'react-redux';


const Dashboard = () => {
let Student=useSelector((state)=>{
  return state.Student
})
console.log(Student);

let Class1=useSelector((state)=>{
  return state.Class
})
console.log(Class1);




let Teacher=useSelector((state)=>{
  return state.Teacher
})
console.log(Teacher);



  
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Heading */}
      <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
      <p className="text-gray-500 mb-6">Welcome to the School Management System</p>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-5 rounded shadow">
          <p className="text-sm text-gray-500 flex justify-between items-center">
            Total Students
            <span className="text-blue-500 text-lg"><Users size={18}/></span>
          </p>
          <h2 className="text-2xl font-bold mt-2">{Student.length}</h2>
          <p className="text-sm text-gray-400">Active students this year</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-sm text-gray-500 flex justify-between items-center">
            Teachers
            <span className="text-green-500 text-lg"><GraduationCap size={18}/></span>
          </p>
          <h2 className="text-2xl font-bold mt-2">{Teacher.length}</h2>
          <p className="text-sm text-gray-400">Active teaching staff</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-sm text-gray-500 flex justify-between items-center">
            Classes
            <span className="text-purple-500 text-lg"><BookOpen size={18}/></span>
          </p>
          <h2 className="text-2xl font-bold mt-2">{Class1.length}</h2>
          <p className="text-sm text-gray-400">Active classes</p>
        </div>

        <div className="bg-white p-5 rounded shadow">
          <p className="text-sm text-gray-500 flex justify-between items-center">
            Academic Year
            <span className="text-red-500 text-lg"><Calendar size={18}/></span>
          </p>
          <h2 className="text-2xl font-bold mt-2">2024-2025</h2>
          <p className="text-sm text-gray-400">Current academic year</p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Recent Activities */}
        <div className="bg-white p-5 rounded shadow">
          <h3 className="text-md font-semibold mb-2">Recent Activities</h3>
          <p className="text-sm text-gray-400 mb-4">Latest activities in the system</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></span>
              <div>
                <p className="text-sm">New student John Doe enrolled in Grade 10A</p>
                <span className="text-xs text-gray-400">2 hours ago</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 mt-2 bg-green-500 rounded-full"></span>
              <div>
                <p className="text-sm">Teacher Sarah Johnson assigned to Math class</p>
                <span className="text-xs text-gray-400">4 hours ago</span>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-2 h-2 mt-2 bg-purple-500 rounded-full"></span>
              <div>
                <p className="text-sm">Grade 9B schedule updated</p>
                <span className="text-xs text-gray-400">1 day ago</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-5 rounded shadow">
          <h3 className="text-md font-semibold mb-2">Quick Actions</h3>
          <p className="text-sm text-gray-400 mb-4">Common tasks and shortcuts</p>
          <div className="space-y-3">
            <button className="w-full py-2 px-4   flex items-center justify-center gap-x-[15px]   bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition">
              <Users size={18}/> Add New Student
            </button>
            <button className="w-full py-2 px-4    flex items-center justify-center gap-x-[15px]  bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 transition">
              <GraduationCap size={18}/> Add New Teacher
            </button>
            <button className="w-full flex items-center justify-center gap-x-[15px] py-2 px-4 bg-purple-100 text-purple-700 rounded text-sm hover:bg-purple-200 transition">
              <BookOpen size={18}/> Create New Class
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
