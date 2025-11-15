import { Key } from "lucide-react";
import React, { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";



export default function AttendanceCalendar() {
  const [date, setDate] = useState(new Date());

  // Example Attendance Data
  const attendance = {
    "2025-09-19": "Present",
    "2025-09-20": "Absent",
    "2025-09-21": "Late"
  };

  // Function to format date into YYYY-MM-DD
  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">📅 Attendance Calendar</h1>

      <Calendar
        onChange={setDate}
        value={date}
        className={`bg-amber-300`}
        tileClassName={({ date }) => {
          const key = formatDate(date);

          console.log(key);
          

           if (attendance[key] === "Present") return "present";
    if (attendance[key] === "Absent") return "absent";
    if (attendance[key] === "Late") return "late";
    return "";
        }}
      />

      <p className="mt-4">
        Selected Date: <b>{date.toDateString()}</b>
      </p>
    </div>
  );
}

