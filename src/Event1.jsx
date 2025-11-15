// Announcements.jsx
import React, { useState } from 'react';
import { Pin,Trash2, SquarePen} from 'lucide-react';
import { ParticularForm } from "./Redux-toolkit/AdminSlice";
import { useSelector ,useDispatch} from "react-redux";
import AddClassModal from './Classform';
const announcements = [
  {
    id: 1,
    title: 'Mid-Term Examination Schedule Released',
    priority: 'High',
    priorityColor: 'bg-orange-100 text-orange-800',
    description:
      'The mid-term examination schedule for all classes has been released. Students can check the detailed schedule on the notice board.',
    by: 'Academic Department',
    startDate: '2024-07-29',
    expiryDate: '2024-08-15',
    recipients: ['Students', 'Parents', 'Teachers'],
  },
  {
    id: 2,
    title: 'Library Hours Extended',
    priority: 'Medium',
    priorityColor: 'bg-blue-100 text-blue-800',
    description:
      'The school library will now remain open until 7 PM on weekdays to accommodate students preparing for exams.',
    by: 'Library Department',
    startDate: '2024-07-28',
    expiryDate: null,
    recipients: ['Students'],
  },
];

const Announcements11 = () => {
  const [activeTab, setActiveTab] = useState('Announcements');
  let dispatch=useDispatch()

  return (
    <div className="p-6 bg-white space-y-4">
      {/* Tabs */}
     

      {/* Header */}
      {activeTab === 'Announcements' && (
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[18px] font-semibold">Announcements</h2>
            <p className=" text-[13px] my-[13px] text-gray-600">
              Manage school‑wide announcements and notices
            </p>
          </div>
          <button
          onClick={()=>{
             dispatch(ParticularForm({
                                    checked:true,
                                    role:"Announcement"
                                  }))
          }}
          
          className="bg-black text-[13px] text-white px-4 py-2 rounded-lg  transition">
            + New Announcement
          </button>
        </div>
      )}

      {/* Announcement Cards */}
      <div className="space-y-4">
        {announcements.map((a) => (
          <div
            key={a.id}
            className={`p-4 rounded-lg ${a.priorityColor.replace('text-', 'bg-').replace('bg-', 'bg-')} bg-opacity-20`}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                 
                  <h3 className="text-[14.5px] font-medium">{a.title}</h3>
                  <span className="ml-4 text-[12px] font-semibold uppercase">{a.priority}</span>
                </div>
                <p className="mt-2 text-[13px] text-gray-700">{a.description}</p>
                <p className="mt-2 text-gray-500 text-[12px]">
                  By {a.by} · {a.startDate}
                  {a.expiryDate && ` · Expires: ${a.expiryDate}`}
                </p>
                {/* Recipients */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {a.recipients.map((r) => (
                    <span
                      key={r}
                      className="bg-gray-200 text-gray-800 text-xs px-2 py-1 rounded"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              {/* Actions */}
              <div className="flex flex-col gap-2 ml-4">
                <button aria-label="Pin" className="text-gray-600 hover:text-gray-800">
                  <Pin size={15}/>
                </button>
                <button aria-label="Edit" className="text-blue-600 hover:text-blue-800">
                  <Trash2 size={15}/>
                </button>
                <button aria-label="Delete" className="text-red-600 hover:text-red-800">
                < SquarePen size={15}/>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    
    </div>
   
  );
};

export default Announcements11;
