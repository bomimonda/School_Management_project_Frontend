import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Dashboard from "./Dashboard";
import Sidebar from "./Sidebar";
import ClassManagement from "./AdminClass";
import AddClassModal from "./Classform";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Admin from "./Admin";
import Layout from "./Layout";
import Fee_Student11 from "./Fee_Student11";
import DashboardHeader from "./Announcement";
import StudentDashboard from "./StudentDashboard";
import TeacherAttendance from "./TeacherAttendance";
import AttendanceManagement from "./TeacherAttendance"
import AddUserForm from "./Login";
import Protected1 from "./Protected1";
import Protected2 from "./Protected2";
import ResultTable from "./TeacherReault";
import Studentresultlist from "./Studentresultlist";
import Studentresultlist2 from "./Studentlist2";
import Protected3 from "./Protected3";
import Student_Attendence from "../Student_Attendence";
import ResultTable1 from "./Student_Result";
import FeeManagement from "./Fee"

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <AddUserForm />,
    },
    {
      // path:"/Da",
      path: "/Dashboard",
      // element:<Layout/>,
      element: <Protected1 />,
      children: [
       {
          path: "",
          element: <Layout />, // layout will render Dashboard + children
          children: [
            { path: "", element: <Dashboard /> },  // default child
            { path: "Student", element: <Admin /> },
            { path: "Teacher", element: <Admin /> },
            { path: "Class", element: <Admin /> },
            { path: "Fee", element: <Admin /> },
            { path: "Announcement", element: <DashboardHeader /> },
          ],
        },
      ],
    },
    {
      path:"/Teacher",
      element:<Protected2/>,
      children:[
           {
             path:"",
             element:<StudentDashboard/>
           },
            {
             path:"Attendance",
             element:<AttendanceManagement/>
           },
                       {
             path:"Result",
             element:<Studentresultlist/>
           },
           
                       {
             path:"Studentlist",
             element:<Studentresultlist2/>
           },
           {
                       
             path:"/Teacher/:id",
             element:<ResultTable/>
           }

      ]
    },
     {
      path:"/Student",
      element:<Protected3/>,
      children:[
           {
             path:"",
             element:<StudentDashboard/>
           },
            {
             path:"Attendance",
             element:<Student_Attendence/>
           },
                       {
             path:"Result",
             element:<ResultTable1/>
           },
           
                       {
             path:"Studentlist",
             element:<Studentresultlist2/>
           },
           {
                       
             path:"/Student/:id",
             element:<ResultTable/>
           },
           {
            path:'Fee_Student',
            element:<Fee_Student11/>
           }

      ]
    }
  ]);

  // return <RouterProvider router={router} />;

  
  return <RouterProvider router={router} />;
  

 
}

export default App;