import { useState } from "react";
import { Search } from "lucide-react";
import { useSelector } from "react-redux";

export default function AttendanceTable() {
  const [search, setSearch] = useState("");
 
   let detail=useSelector((state)=>{
        return state.Attendence_detail
   })
 
   console.log(detail);
   
  


  let Studentlist=useSelector((state)=>{
   return state.StudentList
  })

  console.log(Studentlist);
  
  

  const data = [
    { student: "John Doe", class: "10A", date: "2025-09-10", subject: "General", status: "Present", notes: "-" },
    { student: "John Doe", class: "10A", date: "2025-09-10", subject: "General", status: "Present", notes: "-" },
    { student: "Jane Smith", class: "10A", date: "2025-09-10", subject: "General", status: "Present", notes: "-" },
    { student: "Mike Johnson", class: "10A", date: "2025-09-10", subject: "General", status: "Absent", notes: "-" },
    { student: "Sarah Wilson", class: "10A", date: "2025-09-10", subject: "General", status: "Absent", notes: "-" },
  ];

  const filtered = data.filter((item) =>
    item.student.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white shadow mt-[80px] rounded-2xl p-6">
      {/* Header */}
      <h2 className="text-xl font-semibold">Attendance Records</h2>
      <p className="text-gray-500 text-sm">Historical attendance data</p>

      {/* Search */}
      <div className="relative mt-4">
        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search students..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[300px] pl-10 pr-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto mt-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-600 border-b">
              <th className="py-2 px-4">Student</th>
              <th className="py-2 px-4">Class</th>
              <th className="py-2 px-4">Date</th>
             
              <th className="py-2 px-4">Status</th>
              <th className="py-2 px-4">Notes</th>
            </tr>
          </thead>
          <tbody>
            {Studentlist.map((item, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="py-2 px-4">{item.Student}</td>
                <td className="py-2 px-4">{item.Studentclass}</td>
                <td className="py-2 px-4">{detail.date}</td>
              
                <td className="py-2 px-4">
                
                    <span className="px-3 py-1 text-green-700 bg-green-100 rounded-full text-sm font-medium">
                      ✓ {item.checked}
                    </span>
                  
                </td>
                <td className="py-2 px-4">--</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
