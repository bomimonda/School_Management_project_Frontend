import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  BarChart2,
  Calendar,
  ClipboardCheck,
  CalendarDays,
  CircleUser,
  Activity,
  Settings,
  LogOut,
  BellDot,
} from "lucide-react";
import { FaMedal } from "react-icons/fa";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
const StudentDashboard = () => {
  let Bio = useSelector((state) => {
    return state.Bio;
  });
  console.log(Bio);
  let a = localStorage.getItem("Role11");
  console.log(a);

  return (
    <>
      <div className="navbar flex w-[100%] items-center mb-[0px]   pr-[60px] bg-white justify-between">
        <div className="flex items-center w-[100%]  border-gray-400  gap-2 px-6 py-4 ">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.k_UdWvAoGjnxvCtmvhBCyQHaHa?pid=Api&h=220&P=0"
            alt="logo"
            className="w-[55px] h-[55px]"
          />
          <div>
            <h1 className="font-semibold text-lg">SchoolMS</h1>
          </div>
        </div>
        <div className="name flex    items-center gap-x-[10px]">
          <div className="cir h-[45px] w-[45px] flex justify-center items-center bg-gray-800 rounded-full">
            <CircleUser className="text-white" size={30} />
          </div>
          <p className="font-sans text-[20px]  w-[max-content] font-semibold">
            {Bio.Name}
          </p>
        </div>
      </div>
      <div className="p-6 bg-gray-50 min-h-screen">
        {/* Heading */}
        <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
        <p className="text-gray-500 mb-6">
          Welcome to the School Management System
        </p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 max-h-[max-content]  min-h-[120px] sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <NavLink to={`/${a}/Attendance`}>
            <div className="bg-white h-[130px]  px-[20px] py-[8px] flex flex-col justify-between rounded shadow">
              <p className="text-sm text-gray-500 font-semibold  flex justify-between items-center">
                Teachers
              </p>
              <span className="text-green-500 text-lg">
                <ClipboardCheck size={38} />
              </span>

              <p className="text-[16px] font-semibold text-gray-400">
                Student Attendance
              </p>
            </div>
          </NavLink>
          <NavLink to={`/${a}/Result`}>
            <div className="bg-white h-[130px]  px-[20px] py-[8px] flex flex-col justify-between rounded shadow">
              <p className="text-sm text-gray-500 font-semibold  flex justify-between items-center">
                Teachers
              </p>
              <span className="text-purple-500 text-lg">
                <FaMedal size={38} />
              </span>

              <p className="text-[16px] font-semibold text-gray-400">
                Student Result
              </p>
            </div>
          </NavLink>

          <NavLink to={`/${a}/Studentlist`}>
            <div className="bg-white h-[130px]  px-[20px] py-[8px] flex flex-col justify-between rounded shadow">
              <p className="text-sm text-gray-500 font-semibold  flex justify-between items-center">
                Teachers
              </p>
              <span className="text-red-500 text-lg">
                <CircleUser size={38} />
              </span>

              <p className="text-[16px] font-semibold text-gray-400">
                Student List
              </p>
            </div>
          </NavLink>

         <NavLink to={`/${a}/Fee_Student`}>
 <div className="bg-white  h-[130px] px-[20px] py-[8px] flex flex-col justify-between rounded shadow">
            <p className="text-sm text-gray-500 font-semibold  flex justify-between items-center">
              Teachers
            </p>
            <span className="text-purple-500 text-lg">
              <CalendarDays size={38} />
            </span>

            <p className="text-[16px] font-semibold text-gray-400">
              Current academic year 2024-2025
            </p>
          </div>

         </NavLink>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Recent Activities */}
          <div className="bg-white p-5 rounded shadow">
            <h3 className="text-md font-semibold mb-2">Recent Activities</h3>
            <p className="text-sm text-gray-400 mb-4">
              Latest activities in the system
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-blue-500 rounded-full"></span>
                <div>
                  <p className="text-sm">
                    New student John Doe enrolled in Grade 10A
                  </p>
                  <span className="text-xs text-gray-400">2 hours ago</span>
                </div>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 mt-2 bg-green-500 rounded-full"></span>
                <div>
                  <p className="text-sm">
                    Teacher Sarah Johnson assigned to Math class
                  </p>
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
            <p className="text-sm text-gray-400 mb-4">
              Common tasks and shortcuts
            </p>
            <div className="space-y-3">
              <button className="w-full py-2 px-4   flex items-center justify-center gap-x-[15px]   bg-blue-100 text-blue-700 rounded text-sm hover:bg-blue-200 transition">
                <Users size={18} /> Total Student
              </button>
              <button className="w-full py-2 px-4    flex items-center justify-center gap-x-[15px]  bg-green-100 text-green-700 rounded text-sm hover:bg-green-200 transition">
                <GraduationCap size={18} /> Teacher Name
              </button>
              <button className="w-full flex items-center justify-center gap-x-[15px] py-2 px-4 bg-purple-100 text-purple-700 rounded text-sm hover:bg-purple-200 transition">
                <BookOpen size={18} /> Class Name
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;
