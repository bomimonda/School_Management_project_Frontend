import React from "react";
import { DollarSign, AlertCircle, Clock, CheckCircle } from "lucide-react";
import PaymentRecords from "./Payment";
import { useSelector } from "react-redux";

const FeeManagement = () => {
     let Student1=useSelector((state)=>{
        return state.Fee_Student
      })
      console.log(Student1);

      let Toatal=Student1.reduce((acu,val)=>{
          return acu+Number(val.Amount)
      },0)
      
  const stats = [
    {
      title: "Total Collected",
      amount: "₹0",
      subtitle: "This month",
      icon: <DollarSign className="text-green-500" size={20} />,
    },
    {
      title: "Pending",
      amount: `₹ ${Toatal}`,
      subtitle: "Outstanding dues",
      icon: <AlertCircle className="text-yellow-500" size={20} />,
    },
    {
      title: "Overdue",
      amount: "₹0",
      subtitle: "Past due date",
      icon: <Clock className="text-red-500" size={20} />,
    },
    {
      title: "Collection Rate",
      amount: "0%",
      subtitle: "This academic year",
      icon: <CheckCircle className="text-blue-500" size={20} />,
    },
  ];

  const tabs = ["Payments"];

  return (
    <div className="p-6  bg-gray-50 min-h-screen overflow-hidden">
      <div className="w-[95%] m-auto">
        <h1 className="text-2xl font-semibold text-gray-800">Fee Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage school fees, structures, and payment tracking
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 w-[96%] m-auto sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {stats.map((item, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl shadow-sm p-5 flex flex-col border hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-medium text-gray-600">
                {item.title}
              </h2>
              {item.icon}
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{item.amount}</p>
            <span className="text-xs text-gray-500 mt-1">{item.subtitle}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex w-[95%] m-auto gap-4 mt-6 border-b border-gray-200">
        {tabs.map((tab, index) => (
          <button
            key={index}
            className={`pb-2 text-sm font-medium ${
              index === 0
                ? "border-b-2 border-gray-900 text-gray-900"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      <PaymentRecords/>
    </div>
  );
};

export default FeeManagement;
