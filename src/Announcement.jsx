import React, { useState } from 'react';
import { Megaphone ,CalendarDays,Pin,Bell} from 'lucide-react';
import Announcements11 from './Event1';
import EventsCalendar from './Event2';
import { useSelector, useDispatch } from "react-redux";
import AddClassModal from './Classform';


const metricData = [
  {
    label: 'Active Announcements',
    value: 2,
    subtitle: 'Currently published',
    icon: Megaphone,
    color:"text-blue-600"
  },
  {
    label: 'Upcoming Events',
    value: 2,
    subtitle: 'Next 30 days',
    icon:CalendarDays ,
    color:"text-green-400"
  },
  {
    label: 'Pinned Items',
    value: 1,
    subtitle: 'High priority',
    icon:Pin ,
    color:"text-purple-500"
  },
  {
    label: 'Notifications Sent',
    value: '2,847',
    subtitle: 'This month',
    icon:Bell ,
    color:"text-yellow-600"
  },
];

const DashboardHeader = () => {
  const [activeTab, setActiveTab] = useState('Announcements');
  console.log(activeTab);


  let Data=useSelector((state)=>{
    console.log(state);
    
  })
  

  return (
    <div className="space-y-6  h-[100vh] overflow-y-scroll  bg-gray-100 p-4">
      {/* Title & Subtitle */}
      <div>
        <h2 className="text-2xl font-semibold  ">
          Announcements &amp; Events
        </h2>
        <p className="text-gray-600">
          Manage school‑wide announcements and upcoming events
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricData.map(({ label, value, subtitle, icon: Icon,color }) => (
          <div
            key={label}
            className="bg-white  rounded-lg shadow p-5 flex justify-between items-center"
          >
            <div>
              <p className="text-gray-500 text-[16px] font-semibold">{label}</p>
              <p className="text-2xl font-bold mt-1">{value}</p>
              <p className="text-gray-400 text-xs">{subtitle}</p>
            </div>
            <Icon size={18} className={color} />
          </div>
        ))}
      </div>

      {/* Tab Toggle */}
      <div className="inline-flex bg-white rounded-full p-1">
        {['Announcements', 'Events'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 rounded-full text-sm font-medium transition ${
              activeTab === tab
                ? 'bg-white shadow'
                : 'text-gray-500 hover:bg-white'
            }`}
            aria-pressed={activeTab === tab}
          >
            {tab}
          </button>
        ))}
      </div>
         <AddClassModal/>
      {activeTab=="Announcements"? <Announcements11 />:<EventsCalendar/>}
     
      
    </div>

  );
};

export default DashboardHeader;