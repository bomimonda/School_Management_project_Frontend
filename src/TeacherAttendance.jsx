import React, { useState } from "react";
import { Calendar } from "lucide-react";
import AttendanceTable from "./AttendanceTabel";
import { useSelector, useDispatch } from "react-redux";
import { Attendance_Message, Student_Attendence } from "./Redux-toolkit/AdminSlice";
import { useEffect } from "react";
import { StudentList1 } from "./Redux-toolkit/AdminSlice";
import { Attendence_Sheet, Attendance_Get } from "./Redux-toolkit/AdminSlice";

export default function AttendanceManagement() {
  const [date, setDate] = useState(
    `${new Date().getDate()}-0${
      new Date().getMonth() + 1
    }-${new Date().getFullYear()}`
  );
  let dispatch = useDispatch();

  let Bio = useSelector((state) => {
    return state.Bio;
  });
  console.log("Bio");

  console.log(Bio);

  let Studentlist = useSelector((state) => {
    return state.StudentList;
  });
  console.log("Bio");
  console.log("Studentlist");

  console.log(Studentlist);

  let con = Studentlist.every((val, ind) => {
    return val.checked !== false;
  });
  console.log("con");

  console.log(con);

  let detail = useSelector((state) => {
    return state.Attendence_detail;
  });

  console.log(detail);

  useEffect(() => {
    if (Bio.Name !== "" && Studentlist.length == 0) {
      dispatch(Student_Attendence(Bio));
    }

    return () => {};
  }, [Bio]);

  // useEffect(() => {

  //   if (Bio.Name!==""&&Studentlist.length==0) {
  //       dispatch(Attendance_Get({Teacher1:Bio.Name,date,email:Bio.email}))
  //   }

  //   return () => {

  //   }
  // }, [Bio,dispatch])

  const students = [
    { id: 1, name: "John Doe", class: "10A", initial: "J" },
    { id: 2, name: "Jane Smith", class: "10A", initial: "J" },
    { id: 3, name: "Mike Johnson", class: "10A", initial: "M" },
    { id: 4, name: "Sarah Wilson", class: "10A", initial: "S" },
  ];

  const summary = {
    present: 142,
    late: 8,
    absent: 12,
    excused: 5,
    rate: 85.6,
  };

  if (Studentlist.length == 0) {
    return;
  }

  return (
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
            <div className="one flex gap-x-[30px]">
               <button
              onClick={()=>{
                dispatch(Attendance_Message(Studentlist))
              }}
             
              disabled={!con}
              className={`rounded-[5px]  ${
                con == true ? "bg-black" : "bg-gray-700"
              }   flex justify-center text-[14px] items-center w-[130px] h-[38px]  py-[15px] text-white`}
            >
              Send Message
            </button>

            <button
              onClick={() => [
                dispatch(
                  Attendence_Sheet({
                    Mounth: `${new Date().toLocaleString("default", {
                      month: "long",
                    })}`,
                    date: `${new Date().getDate()}-${
                      new Date().getMonth() + 1
                    }-${new Date().getFullYear()}`,
                    Attendence: Studentlist,
                    Class: Studentlist[0].Studentclass,
                  })
                ),
              ]}
              disabled={!con}
              className={`rounded-[5px] ${
                con == true ? "bg-black" : "bg-gray-700"
              }   flex justify-center items-center w-[100px] h-[38px]  py-[15px] text-white`}
            >
              Save
            </button>
            </div>
          </div>
          {/* Date, Class, Subject */}
          <div className="flex  mb-[20px] flex-col md:flex-row gap-3 ">
            <div className="flex items-center border  rounded-lg px-3 py-2 w-full md:w-1/3">
              <Calendar className="w-5 h-5 text-gray-400 mr-2" />
              <input
                type="date"
                value={`${new Date().getFullYear()}-${
                  new Date().getMonth() + 1
                }-${new Date().getDate()}`}
                onChange={(e) => setDate(e.target.value)}
                className="w-full outline-none text-gray-600"
              />
            </div>

            <select className="border rounded-lg px-3 py-2 w-full md:w-1/3 text-gray-600">
              <option>{Studentlist[0].Studentclass}</option>
            </select>

            <select className="border rounded-lg px-3 py-2 w-full md:w-1/3 text-gray-600">
              <option> Class Incharge {Bio.Name}</option>
            </select>
          </div>

          {/* Student List */}
          <div className="space-y-3 mt-[20px]">
            {Studentlist.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between border rounded-xl p-3"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-gray-200 text-gray-600 font-semibold rounded-full">
                    {student.Student.split(" ")[1][0]}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">
                      {student.Student}
                    </p>
                    <p className="text-sm text-gray-500">
                      {student.Studentclass}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => {
                      dispatch(
                        StudentList1({ data: student._id, status: "Present" })
                      );
                    }}
                    className={`px-3 py-1 text-sm  rounded-md ${
                      student.checked == "Present"
                        ? "bg-black text-white"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    ✓ Present
                  </button>
                  <button
                    onClick={() => {
                      dispatch(
                        StudentList1({ data: student._id, status: "Late" })
                      );
                    }}
                    className={`px-3 py-1 text-sm rounded-md    ${
                      student.checked == "Late"
                        ? "bg-black text-white"
                        : "bg-yellow-100 text-yellow-700"
                    } "`}
                  >
                    ⚠ Late
                  </button>
                  <button
                    onClick={() => {
                      dispatch(
                        StudentList1({ data: student._id, status: "Absent" })
                      );
                    }}
                    className={`px-3 py-1 text-sm rounded-md    ${
                      student.checked == "Absent"
                        ? "bg-black text-white"
                        : "bg-red-100 text-red-700"
                    } "`}
                  >
                    ✕ Absent
                  </button>
                  <button
                    onClick={() => {
                      dispatch(
                        StudentList1({ data: student._id, status: "Excused" })
                      );
                    }}
                    className={`px-3 py-1 text-sm rounded-md    ${
                      student.checked == "Excused"
                        ? "bg-black text-white"
                        : "bg-blue-100 text-blue-700"
                    } "`}
                  >
                    ✓ Excused
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Summary */}
        <div className="bg-white shadow rounded-2xl p-5">
          <h2 className="text-lg font-semibold text-gray-700">
            Attendance Summary
          </h2>
          <p className="text-sm text-gray-500 mb-4">
            Today&apos;s attendance overview
          </p>

          <div className="space-y-3">
            <div className="flex justify-between items-center bg-green-50 px-3 py-2 rounded-lg">
              <span className="text-green-700">✓ Present</span>
              <span className="font-semibold text-green-700">
                {detail.Present}
              </span>
            </div>
            <div className="flex justify-between items-center bg-yellow-50 px-3 py-2 rounded-lg">
              <span className="text-yellow-700">⚠ Late</span>
              <span className="font-semibold text-yellow-700">
                {detail.Late}
              </span>
            </div>
            <div className="flex justify-between items-center bg-red-50 px-3 py-2 rounded-lg">
              <span className="text-red-700">✕ Absent</span>
              <span className="font-semibold text-red-700">
                {detail.Absent}
              </span>
            </div>
            <div className="flex justify-between items-center bg-blue-50 px-3 py-2 rounded-lg">
              <span className="text-blue-700">✓ Excused</span>
              <span className="font-semibold text-blue-700">
                {detail.Excused}
              </span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-gray-700 font-semibold">
              Attendance Rate:{" "}
              <span className="text-indigo-600">{summary.rate}%</span>
            </p>
          </div>
        </div>
      </div>
      <AttendanceTable />
    </div>
  );
}
