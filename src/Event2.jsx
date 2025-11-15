import React from "react";
import { SquarePen,Trash2,CalendarDays } from 'lucide-react';
import { ParticularForm } from "./Redux-toolkit/AdminSlice";
import { useSelector ,useDispatch} from "react-redux";
const events = [
  {
    id: 1,
    title: "Annual Sports Day",
    category: "Sports",
    location: "School Sports Ground",
    description:
      "Inter-house sports competitions including athletics, football, basketball, and other games.",
    dateStart: "2024-08-15",
    dateEnd: "2024-08-16",
    time: "08:00 - 17:00",
    organizedBy: "Sports Department",
    status: "Scheduled",
    tags: ["Students", "Teachers", "Staff"],
  },
  {
    id: 2,
    title: "Parent-Teacher Meeting",
    category: "Meeting",
    location: "School Auditorium",
    description: "Quarterly meeting to discuss student progress and performance.",
    dateStart: "2024-08-10",
    dateEnd: "2024-08-10",
    time: "10:00 - 15:00",
    organizedBy: "Academic Department",
    status: "Scheduled",
    tags: ["Parents", "Teachers"],
  },
];

const categoryColors = {
  Sports: "bg-green-100 text-green-600",
  Meeting: "bg-gray-200 text-gray-600",
};

const statusColors = {
  Scheduled: "bg-green-100 text-green-600",
};

const tagColors = {
  Students: "bg-gray-200 text-gray-600",
  Teachers: "bg-gray-200 text-gray-600",
  Staff: "bg-gray-200 text-gray-600",
  Parents: "bg-gray-200 text-gray-600",
};

export default function EventsCalendar() {
  let dispatch=useDispatch()
  return (
    <div className="p-6  bg-white w-[100%] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="font-semibold text-gray-900 text-lg">Events Calendar</h2>
          <p className="text-gray-500 my-[15px] text-sm">Manage school events and activities</p>
        </div>
        <button 
          onClick={() => {
                      
         dispatch(ParticularForm({
                        checked:true,
                        role:"Event"
                      }))
        
                      }}
        className="bg-black  text-[13px] text-white px-4 py-2 rounded hover:bg-gray-900 transition">
          + New Event
        </button>
      </div>

      {/* Events list */}
      <div className="space-y-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="border border-gray-200 rounded-lg p-6 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div className="flex   items-center space-x-2">
              <CalendarDays size={22} className="text-blue-500 mr-[15px]"/>
                <div>
                  <h3 className="font-semibold text-gray-900">{event.title}</h3>
                  <p className="text-gray-500 text-sm">{event.location}</p>
                </div>
                <span
                  className={`ml-2 rounded-full px-2 py-0.5 text-xs font-medium ${categoryColors[event.category]}`}
                >
                  {event.category}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-gray-600">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[event.status]}`}
                >
                  {event.status}
                </span>
                <button
                  aria-label="Edit event"
                  className="hover:text-gray-900 transition"
                >
                 <SquarePen size={16}/>
                </button>
                <button
                  aria-label="Delete event"
                  className="hover:text-gray-900 transition"
                >
                  <Trash2 size={16}/>
                </button>
              </div>
            </div>

            <p className="text-gray-600 text-[15px] mt-4">{event.description}</p>

            <p className="text-gray-400 text-xs mt-3">
              {event.dateStart} - {event.dateEnd} &nbsp; {event.time} &nbsp; Organized
              by {event.organizedBy}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {event.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className={`text-xs font-medium rounded-full px-2 py-0.5 ${tagColors[tag]}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
