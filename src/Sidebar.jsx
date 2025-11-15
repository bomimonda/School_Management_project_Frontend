import { useState } from "react";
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
  BellDot,
  Megaphone, 
  DollarSign
} from "lucide-react";

import { NavLink } from "react-router-dom";



export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path:"/" },
    { name: "Students", icon: Users,path:"/Dashboard/Student" },
    { name: "Teachers", icon: GraduationCap,path:"/Dashboard/Teacher" },
    { name: "Classes", icon: BookOpen ,path:"/Dashboard/Class"},
    { name: "Fee Management", icon: DollarSign ,path:"/Dashboard/Fee" },
    { name: "Announcements", icon:Megaphone , path:"/Dashboard/Announcement" },
     {name:"Notification", icon:BellDot},
    { name: "Settings", icon: Settings },
   
   
  ];

  return (
    <div className="h-screen w-[100%] bg-white stickey border-gray-400  border-r flex flex-col justify-between">
      {/* Logo */}
      <div>
        <div className="flex items-center w-[100%]  border-gray-400  gap-2 px-6 py-4 border-b">
          <img
            src="https://tse3.mm.bing.net/th/id/OIP.k_UdWvAoGjnxvCtmvhBCyQHaHa?pid=Api&h=220&P=0"
            alt="logo"
            className="w-[55px] h-[55px]"
          />
          <div>
            <h1 className="font-semibold text-lg">SchoolMS</h1>
            <p className="text-xs text-gray-500">Admin Panel</p>
          </div>
        </div>

        {/* Menu */}
        <nav className="mt-4 flex w-[100%]    flex-col gap-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
             <NavLink className="w-[100%]" to={item.path!==undefined?item.path:"/"} >

               <button
                key={item.name}
                onClick={() => setActive(item.name)}
                className={`flex items-center gap-3  w-[100%]  px-6 py-2 text-sm font-medium transition rounded-md
                  ${
                    active === item.name
                      ? "bg-black text-white"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Icon size={18} />
                {item.name}
              </button>
             </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="px-6 py-4 border-gray-400  border-t">
        <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-500">
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}
