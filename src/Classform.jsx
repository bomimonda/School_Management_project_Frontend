import { useState } from "react";
import { ReceiptRussianRuble, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useDispatch, useSelector } from "react-redux";
import { Classdata } from "./Redux-toolkit/AdminSlice";
import { ParticularForm } from "./Redux-toolkit/AdminSlice";
import { Teacherdata } from "./Redux-toolkit/AdminSlice";
import { Studentdata ,Class_Data_Update,Student_Data_Update,Teacher_Data_Update,Fee_Adds} from "./Redux-toolkit/AdminSlice";


export default function AddClassModal() {
  let dispatch = useDispatch();

  
    let Student_Class_Name=useSelector((state)=>{
       return state.Student_Class
    })

    console.log(Student_Class_Name);
    

  let open2 = useSelector((state) => {
    return state.AdminManagementForm;
  });
  console.log(open2);

    let Fee_Class1=useSelector((state)=>{
    return state.Fee_Class
    })

  let Fee=useSelector((state,action)=>{
    return state.Fee_Class
  })
  
  let Teacherlist = useSelector((state) => {
    return state.Teacher;
  });

  let Class = useSelector((state) => {
    return state.Class;
  });

  console.log(Class);

  let Update = useSelector((state) => {
    return state.Update;
  });

  let Fee_Class=useSelector((state)=>{
    return state.Student_Class
  })

  console.log(Update);
  console.log("State");

  console.log(Fee_Class);
  

  const classes = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  let years = [2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009,
             2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019,
             2020, 2021, 2022, 2023, 2024, 2025]

  console.log(open2);

  const subjects = [
    "Mathematics",
    "English",
    "Urdu",
    "Physics",
    "Chemistry",
    "Biology",
    "Computer Science",
    "Islamiat",
    "Pak Studies",
    "History",
    "Geography",
    "Economics",
    "Accounting",
    "Business Studies",
  ];

  const handleSubmit = (e, b) => {
    console.log(b);

    e.preventDefault();
    let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());
    console.log(obj);
    if (Update.length == 0) {
      if (b == "Class") {
        if (obj.ClassteacherName == "") {
          alert("Teacher not found");
        } else {
          dispatch(Classdata(obj));
        }
      } else if (b == "Teacher") {
        dispatch(Teacherdata(obj));
      } else if (b == "Student") {
        if (obj.Phone.length !== 11) {
          alert("Phone length must be 11");
        } else {
          dispatch(Studentdata(obj));
        }
      }
      else if (b=="Fee") {
        dispatch(Fee_Adds(obj))
        
      }
    }else{
       if (b == "Class") {
        if (obj.ClassteacherName == "") {
          alert("Teacher not found");
        } else {
          dispatch(Class_Data_Update({id:Update[0]._id,data:obj}))
        }
      }else if (b == "Teacher") {
          dispatch(Teacher_Data_Update({id:Update[0]._id,data:obj}))
        // dispatch(Teacherdata(obj));
      }
       else if (b == "Student") {
        if (obj.Phone.length !== 11) {
          alert("Phone length must be 11");
        } else {
            dispatch(Student_Data_Update({id:Update[0]._id,data:obj}))
          // dispatch(Studentdata(obj));
        }
      }
      // else if(b=="Fee"){
      //   console.log("Fee");
        
      //   console.log(obj);
      //   dispatch(Fee_Adds(obj))
        

      // }
    }
  };

  if (open2.role == "Class") {
    return createPortal(
      <div
        className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}
      >
        <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-lg font-semibold">
                {Update.length !== 0 ? "Edit" : "Add New"} Class
              </h2>
              <p className="text-sm text-gray-500">
                Create a new class with the details below.
              </p>
            </div>
            <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    checked: false,
                    role: "",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              handleSubmit(e, "Class");
            }}
            className="mt-6 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              {/* Class Name */}
              <div>
                <label className="text-sm font-medium">Class</label>
                <select
                  name="ClassName"
                  defaultValue={Update.length !== 0 ? Update[0].ClassName : ""}
                  
                  className="mt-1 w-full rounded-md border-[1px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                >
                  <option value={Update.length !== 0 ? Update[0].ClassName : ""}>{Update.length !== 0 ? Update[0].ClassName : "Class Select"}</option>
                  {Update.length==0?classes.map((val, ind) => {
                    const exists = Class.some((val1, ind1) => {
                      return val1.ClassName == `Class  ${val}`;
                    });

                    console.log("eer");

                    console.log(exists);
                    return (
                      <option
                        className={`${exists == true ? "hidden" : "flex"}`}
                        value={`Class  ${val}`}
                      >
                        {" "}
                        Class {val}{" "}
                      </option>
                    );
                  }):""}
                </select>
              </div>

              {/* Grade */}

              {/* Homeroom */}
              <div>
                <div>
                  <label className="text-sm font-medium">Homeroom</label>
                  <select
                    name="Homeroom"
                    defaultValue={
                      Update.length !== 0 ? Update[0].Data[0].Homeroom : "loop"
                    }
                    
                    className="mt-1 w-full rounded-md border-[1px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                  >
                    <option value={Update.length!==0?Update[0].Data[0].Homeroom:""}>{Update.length!==0?Update[0].Data[0].Homeroom:"Select room"}</option>
                    {Update.length==0?classes.map((val, ind) => {
                      const exists = Class.some((val1, ind1) => {
                        return val1.Data[0].Homeroom == `20${val}`;
                      });

                      console.log("eer");

                      console.log(exists);
                      return (
                        <option
                          className={`${exists == true ? "hidden" : "flex"}`}
                          value={`20${val}`}
                        >
                          {" "}
                          20{val}{" "}
                        </option>
                      );
                    }):""}
                  </select>
                </div>
              </div>

              {/* Capacity */}
              <div>
                <label className="text-sm font-medium">Capacity</label>
                <input
                  type="number"
                  defaultValue={Update.length !== 0 ? Update[0].capacity : ""}
                  name="capacity"
                  className="mt-1 w-full rounded-md  border-[1px] pl-[10px] py-[5px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
            </div>

            {/* Homeroom Teacher */}
            <div>
              <label className="text-sm font-medium">Homeroom Teacher</label>
              <select
                name="ClassteacherName"
                defaultValue={
                  Update.length !== 0
                    ? Update[0].Data[0].ClassteacherName
                    : "loop"
                }
                className="mt-1 w-full rounded-md border-[1px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
              >
                <option value="">Select teacher</option>
                {Teacherlist.map((val, ind) => {
                  console.log("pp");
                  
                  console.log(val);
                  
                  const exists = Class.some((val1, ind1) => {
                    return val1.Data[0].ClassteacherName == val._id;
                  });
                  console.log(exists);

                  return (
                    <option
                      className={`${exists == true ? "hidden" : "flex"}`}
                      value={val._id}
                    >
                      {val.Name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Academic Year */}
              <div>
                <label className="text-sm font-medium">Academic Year</label>
                <select
                  name="Academicyear"
                  
                  defaultValue={
                    Update.length !== 0
                      ? Update[0].Data[0].Academicyear
                      : "loop"
                  }
                  className="mt-1 w-full py-[5px] rounded-md pl-[10px]  border-[2px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                >
                  <option value={ Update.length !== 0
                      ? Update[0].Data[0].Academicyear
                      : ""}>{
                    Update.length !== 0
                      ? Update[0].Data[0].Academicyear
                      : "Select Year"
                  }</option>
                  {
                  Update.length==0?  years.map((val,ind)=>{
                      return (
                        <option value={val}>{val}</option>
                      )
                    }):""
                  }
                </select>
              </div>

              {/* Term */}
            </div>

            {/* Submit Button */}
            {Update.length == 0 ? (
              <button
                type="submit"
                className="w-full mt-4 bg-black text-white rounded-md py-2 text-sm font-medium hover:bg-gray-900"
              >
                Add Class
              </button>
            ) : (
              <button className="w-full mt-4 bg-black text-white rounded-md py-2 text-sm font-medium hover:bg-gray-900">
                Edit Class
              </button>
            )}
          </form>
        </div>
      </div>,
      document.getElementById("por")
    );
  } else if (open2.role == "Teacher") {
    return createPortal(
      <div
        className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}
      >
        <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                {Update.length !== 0 ? "Edit" : "Add New"} Teacher
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Enter the teacher's information below.
              </p>
            </div>
            <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    checked: false,
                    role: "",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              handleSubmit(e, "Teacher");
            }}
            className="space-y-4"
          >
            <div className="flex gap-4">
              <div>
                <label className="text-sm font-medium">First Name</label>
                <input
                  type="text"
                  defaultValue={
                    Update.length !== 0 ? Update[0].Name.split(" ")[0] : ""
                  }
                  name="First"
                  required
                  placeholder="First Name"
                  className="mt-1 w-full   pl-[10px] border-[1px] rounded-md border-gray-300 py-[5px] shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Last Name</label>
                <input
                  type="text"
                  name="Last"
                  defaultValue={
                    Update.length !== 0 ? Update[0].Name.split(" ")[1] : ""
                  }
                  placeholder="Last Name"
                  required
                  className="mt-1 w-full   pl-[10px] border-[1px] rounded-md border-gray-300 py-[5px] shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Portal ID</label>
              <input
                type="text"
                name="PortalId"
                defaultValue={Update.length !== 0 ? Update[0].PortalID : ""}
                required
                placeholder="Portal ID"
                className="mt-1 w-full   pl-[10px] border-[1px] rounded-md border-gray-300 py-[5px] shadow-sm focus:border-black focus:ring-black text-sm"
              />
            </div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              required
              name="email"
              defaultValue={Update.length !== 0 ? Update[0].email : ""}
              placeholder="Email"
              className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
            />

            <div className="flex justify-between gap-4">
              <div>
                <label className="text-sm font-medium">Select subject</label>
                <select
                  name="Subject"
                  defaultValue={
                    Update.length !== 0 ? Update[0].Teacherinfo[0].Subject : ""
                  }
                  className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                >
                  {subjects.map((val, ind) => {
                    return <option value={val}>{val}</option>;
                  })}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium">Select department</label>
                <select
                  name="Department"
                  defaultValue={
                    Update.length !== 0
                      ? Update[0].Teacherinfo[0].Department
                      : ""
                  }
                  className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                >
                  <option value="Humanities">Humanities</option>
                  <option value="Sciences">Sciences</option>
                  <option value="Mathematics">Mathematics</option>
                </select>
              </div>
            </div>
            <label className="text-sm font-medium ml-[10px]">Hire Date</label>
            <input
              type="date"
              name="hireDate"
              defaultValue={
                Update.length !== 0 ? Update[0].Teacherinfo[0].hireDate : ""
              }
              required
              className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
            />

            {Update.length !== 0 ? (
              <button className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition">
                Edit Teacher
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
              >
                Add Teacher
              </button>
            )}
          </form>
        </div>
      </div>,

      document.getElementById("por")
    );
  } else if (open2.role == "Student") {
    return createPortal(
      <div
        className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}
      >
        <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-semibold mb-2">
                {Update.length !== 0 ? "Edit" : "Add New"} Student
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                Enter the students's information below.
              </p>
            </div>
            <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    checked: false,
                    role: "",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              <X size={20} />
            </button>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              handleSubmit(e, "Student");
            }}
            className="space-y-4"
          >
            <div className="flex gap-4">
              <div>
                <label className="text-sm font-medium">First Name</label>
                <input
                  type="text"
                  required
                  defaultValue={
                    Update.length !== 0 ? Update[0].Student.split(" ")[0] : ""
                  }
                  name="First"
                  placeholder="First Name"
                  className="mt-1 w-full   pl-[10px] border-[1px] rounded-md border-gray-300 py-[5px] shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Last Name</label>
                <input
                  type="text"
                  required
                  defaultValue={
                    Update.length !== 0 ? Update[0].Student.split(" ")[1] : ""
                  }
                  name="Last"
                  placeholder="Last Name"
                  className="mt-1 w-full   pl-[10px] border-[1px] rounded-md border-gray-300 py-[5px] shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
            </div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              required
              defaultValue={Update.length !== 0 ? Update[0].Data[0].email : ""}
              placeholder="Email"
              className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
            />

            <label className="text-sm font-medium">Phone No</label>
            <input
              type="number"
              name="Phone"
              defaultValue={Update.length !== 0 ? Update[0].Data[0].Phone : ""}
              placeholder="Phone No"
              className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
            />

            <div className="flex justify-between gap-4">
              <div className="flex flex-col">
                <label className="text-sm  pl-[5px] font-medium">Class</label>
                <select
                  name="ClassName"
                  value={Student_Class_Name}
                  // defaultValue={
                  //   Update.length !== 0 ? Update[0].Studentclass : ""
                  // }
                  disabled={ Update.length !== 0 ? true : false}
                  className="mt-1  py-[5px] w-[250px] rounded-md border-[1px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                >
                  <option value={Student_Class_Name}>{Student_Class_Name}</option>
                  {/* {classes.map((val, ind) => {
                    return (
                      <option value={`Class  ${val}`}> Class {val} </option>
                    );
                  })} */}
                </select>
              </div>
              <div className="portal">
                <label className="text-sm font-medium ml-[10px]">
                  Portal ID
                </label>
                <input
                  type="text"
                  name="PortalID"
                  required
                  readOnly={Update.length !== 0 ? true : false}
                  defaultValue={
                    Update.length !== 0 ? Update[0].Data[0].PortalID : ""
                  }
                  className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
                />
              </div>
            </div>
            <label className="text-sm font-medium ml-[10px]">
              Enrollment Date
            </label>
            <input
              type="date"
               
              name="Enrollment"
              defaultValue={
                Update.length !== 0 ? Update[0].Data[0].Enrollment : ""
              }
              required
              className="mt-1 w-full rounded-md border-[1px]  py-[6px]  pl-[10px] border-gray-300 shadow-sm focus:border-black focus:ring-black text-sm"
            />

            {Update.length !== 0 ? (
              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
              >
                Edit Student
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-black text-white py-2 rounded-md hover:bg-gray-800 transition"
              >
                Add Student
              </button>
            )}
          </form>
        </div>
      </div>,

      document.getElementById("por")
    );
  } else if (open2.role == "Announcement") {
    return createPortal(
      <div
        className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}
      >
        <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Create New Announcement</h2>
            <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    role: "",
                    checked: "false",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Share important information with the school community
          </p>

          {/* Form */}
          <form
            onSubmit={(e) => {
              handleSubmit(e, "Announcement");
            }}
            className="space-y-4"
          >
            {/* Title */}
            <div>
              <label className="block text-sm font-medium">Title</label>
              <input
                type="text"
                name="title"
                className="w-full border rounded-md py-[5px] text-[14px] p-2 mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                placeholder="Enter announcement title"
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium">Content</label>
              <textarea
                name="content"
                className="w-full border rounded-md p-2  py-[5px] text-[14px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                rows={3}
                placeholder="Write announcement details here..."
              ></textarea>
            </div>

            {/* Priority & Expiry Date */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium">Priority</label>
                <select
                  name="priority"
                  className="w-full border py-[5px] text-[14px] rounded-md p-2 mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">Expiry Date</label>
                <input
                  type="date"
                  name="expiryDate"
                  className="w-full border text-[14px] py-[5px] rounded-md p-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Target Audience
              </label>
              <div className="flex flex-wrap gap-2">
                {["Students", "Teachers", "Parents", "Staff"].map((aud) => (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => toggleAudience(aud)}
                    className={`px-4 py-1  text-[13px] rounded-full border `}
                  >
                    {aud}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full text-[14.5px] bg-black text-white py-2 rounded-md hover:bg-gray-800"
            >
              Publish Announcement
            </button>
          </form>
        </div>
      </div>,

      document.getElementById("por")
    );
  } else if (open2.role == "Event") {
    return createPortal(
      <div
        className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}
      >
        <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Create New Event</h2>
            <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    role: "",
                    checked: "false",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          </div>
          <p className="text-sm text-gray-500 mb-4">
            Schedule a new school event or activity
          </p>

          {/* Form */}
          <form
            onSubmit={(e) => {
              (e) => {
                handleSubmit(e, "Event");
              };
            }}
            className="space-y-4"
          >
            {/* Title */}
            <div>
              <label className="block text-sm font-medium">Event Title</label>
              <input
                type="text"
                name="title"
                className="w-full border text-[13px] rounded-md p-2 py-[5px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                placeholder="Enter event title"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium">Description</label>
              <textarea
                name="description"
                className="w-full border text-[14px] rounded-md p-2 mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                rows={3}
                placeholder="Write event details here..."
              ></textarea>
            </div>

            {/* Event Type & Location */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium">Event Type</label>
                <select
                  name="Eventtype"
                  className="w-full border rounded-md p-2 py-[5px] text-[14px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                >
                  <option>Academic</option>
                  <option>Sports</option>
                  <option>Cultural</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">Location</label>
                <input
                  type="text"
                  name="location"
                  className="w-full border rounded-md p-2 py-[5px] text-[14px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                  placeholder="Enter location"
                />
              </div>
            </div>

            {/* Dates */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium">Start Date</label>
                <input
                  type="date"
                  name="startDate"
                  className="w-full border text-[14px] rounded-md py-[5px] p-2 mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">End Date</label>
                <input
                  type="date"
                  name="endDate"
                  className="w-full border rounded-md  text-[14px] py-[5px] p-2 mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Times */}
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-medium">Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  className="w-full border rounded-md p-2 py-[5px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                />
              </div>
              <div className="flex-1">
                <label className="block text-sm font-medium">End Time</label>
                <input
                  type="time"
                  name="endTime"
                  className="w-full border rounded-md p-2 py-[5px] mt-1 focus:ring-2 focus:ring-gray-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Participants */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Participants
              </label>
              <div className="flex flex-wrap gap-2">
                {["Students", "Teachers", "Parents", "Staff"].map((p) => (
                  <button
                    className={`px-4 py-1 text-[12px] rounded-full border `}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-black text-[16px] text-white py-2 rounded-md hover:bg-gray-800"
            >
              Create Event
            </button>
          </form>
        </div>
      </div>,

      document.getElementById("por")
    );
  }

  else if(open2.role=="Fee"){
   return createPortal(
 <div  className={`fixed inset-0  ${
          open2.checked == false ? "hidden" : "flex"
        } items-center justify-center bg-black/50 z-50`}>
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Record New Payment</h2>
                      <button
              onClick={() => {
                dispatch(
                  ParticularForm({
                    role: "",
                    checked: "false",
                  })
                );
              }}
              className="text-gray-500 hover:text-black"
            >
              ✕
            </button>
          {/* <button onClick={onClose} className="text-gray-500 text-xl">&times;</button> */}
        </div>
        <p className="text-sm text-gray-500 mb-4">Add a new fee payment record</p>

        <form 

         onSubmit={(e) => {
            
                handleSubmit(e, "Fee");
              
            }}
        
         
        className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Class</label>
              <input type="text" name="Class" value={Fee_Class1} readOnly   className="w-full focus:outline-none  text-[14px] border rounded-md px-3 py-[5px]" />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Fee Type</label>
               <input type="text" name="Fee_Type" value="School Fee" readOnly   className="w-full focus:outline-none  text-[14px] border rounded-md px-3 py-[5px]" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Amount</label>
              <input
              name="Amount"
                type="number"
               className="w-full  text-[14px] border rounded-md px-3 py-[5px]"
                placeholder="Enter amount"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-700 mb-1">Payment Date</label>
              <input
                type="date"
                name="Payment_Date"
                
                className="w-full  text-[14px] border rounded-md px-3 py-[6px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-1">Payment Method</label>
              <select name="Payment_Method" className="w-full border rounded-md text-[14px] px-3 py-[5.5px] bg-gray-100 text-gray-700">
                <option>Stripe Method</option>
              </select>
            </div>

           
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white text-[14px] py-2 rounded-md mt-2 hover:bg-gray-800"
          >
            Record Payment
          </button>
        </form>
      </div>
    </div>,
    document.getElementById("por")
    )

  }
}
