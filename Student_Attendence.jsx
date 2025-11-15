import React, { useState } from "react";
import { Calendar } from "lucide-react";
import AttendanceCalenda from "./Calender"
import { useSelector, useDispatch } from "react-redux";

import { useEffect } from "react";
import Student from "../Server/Model/Student";
// import { StudentList1 } from "./Redux-toolkit/AdminSlice";
// import { Attendence_Sheet, Attendance_Get } from "./Redux-toolkit/AdminSlice";

const Student_Attendence = () => {
  let Bio = useSelector((state) => {
    return state.Bio;
  });
  console.log(Bio);
  let Attendence = useSelector((state) => {
    return state.Student_Attendence_Date;
  });
  console.log("Attendence");

  console.log(Attendence);

  let Studentlist = [1, 2, 3, 4];

  if (Attendence.Class == "") {
    return;
  }
  return (
    <div>
      <div className="p-6 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-bold text-gray-800">
          Attendance Management
        </h1>
        <p className="text-gray-500">Track and manage student attendance</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Left Section */}
          <div className="lg:col-span-2 bg-white shadow rounded-2xl p-5">
            <div className="one flex items-center mt-[20px] mb-[30px] justify-between">
              <div className="two">
                <h2 className="text-lg font-semibold text-gray-700">
                  Take Attendance
                </h2>
                <p className="text-sm text-gray-500 mb-4">
                  Record attendance for today&apos;s classes
                </p>
              </div>
              <div className="one flex gap-x-[30px]"></div>
            </div>
            {/* Date, Class, Subject */}
            <div className="flex  mb-[20px] flex-col md:flex-row gap-3 ">
              <div className="flex items-center border  rounded-lg px-3 py-2 w-full md:w-1/3">
                <Calendar className="w-5 h-5 text-gray-400 mr-2" />
                <input
                  type="date"
                  value={`${new Date().getFullYear()}-0${
                    new Date().getMonth() + 1
                  }-${new Date().getDate()}`}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full outline-none text-gray-600"
                />
              </div>

              <select className="border rounded-lg px-3 py-2 w-full md:w-1/3 text-gray-600">
                <option>{`${Attendence.Class}`}</option>
              </select>
            </div>

            {/* Student List */}
            <div className="space-y-3 mt-[20px]">
              {Attendence.data.length !== 0
                ? Attendence.data.map((student) => (
                    <div
                      key={student.id}
                      className="flex items-center justify-between border rounded-xl p-3"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 flex items-center justify-center bg-gray-200 text-gray-600 font-semibold rounded-full">
                          {Bio.Name.split(" ")[1][0]}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {Bio.Name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {`${Attendence.Class}`}
                            {/* {student.Studentclass} */}
                          </p>
                        </div>
                      </div>
                      <p>
                        {student.Date}
                      </p>
                      <div className="flex space-x-2">
                        <button
                          className={`px-3 py-1 text-sm  rounded-md ${
                            student.data.status == "Present"
                              ? "bg-black text-white"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          ✓ Present
                        </button>
                        <button
                          className={`px-3 py-1 text-sm rounded-md    ${
                            student.data.status == "Late"
                              ? "bg-black text-white"
                              : "bg-yellow-100 text-yellow-700"
                          } "`}
                        >
                          ⚠ Late
                        </button>
                        <button
                          className={`px-3 py-1 text-sm rounded-md    ${
                           student.data.status == "Absent"
                              ? "bg-black text-white"
                              : "bg-red-100 text-red-700"
                          } "`}
                        >
                          ✕ Absent
                        </button>
                        <button
                          className={`px-3 py-1 text-sm rounded-md    ${
                            student.data.status == "Excused"
                              ? "bg-black text-white"
                              : "bg-blue-100 text-blue-700"
                          } "`}
                        >
                          ✓ Excused
                        </button>
                      </div>
                    </div>
                  ))
                : ""}
            </div>
          </div>
          <AttendanceCalenda/>
        </div>
      </div>
    </div>
  );
};

export default Student_Attendence;
