
import { useEffect } from "react";
import { DollarSign, AlertCircle, Clock, CheckCircle ,  Edit2,
  Trash2} from "lucide-react";
import { useSelector,useDispatch } from 'react-redux'
import { Fee_filter,Payment1 } from "./Redux-toolkit/AdminSlice";

const Fee_Student11 = () => {
    const months = Array.from({ length: 12 }, (_, i) => 
  new Date(0, i).toLocaleString("en", { month: "long" })
);
let a=useSelector((state)=>{
return state.Student_Attendence_Date

}
)

let One= new Date().toLocaleString("en", { month: "long" })


let Fee_Detail=useSelector((state)=>{
  return state.Fee_Detail

})


let dispatch=useDispatch()
useEffect(() => {
  
if (a.Class!==undefined&&a.Class!=="") {
  dispatch(Fee_filter({Class:a.Class}))
}
  return () => {
   
  }
}, [a])



console.log(a);


let Bio=useSelector((state)=>{

  return state.Bio

})


function Date1(a) {
if (Fee_Detail.Payment_Date!==undefined) {
  
    let[year,mounth,date]=Fee_Detail.Payment_Date.split("-") 
    let mounth1=+a+1<10?`0${a+1}`:`${a+1}`
    return `${year}-${mounth1}-${date}`
}
  
}

let Last=new Date().getMonth()
  const stats = [
    {
      title: "Total Collected",
      amount: "₹0",
      subtitle: "This month",
      icon: <DollarSign className="text-green-500" size={20} />,
    },
    {
      title: "Pending",
      amount: `₹${months.slice(0,Last+1).length*Fee_Detail.Amount}`,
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

  let Student1=[1,2,3,4,5,6,7]

  

  const getStatusBadge = (status) => {
    switch (status) {
      case "Paid":
        return (
          <span className="flex items-center w-[max-content] gap-1 bg-green-100 text-green-700 text-xs font-medium px-2 py-1 rounded-full">
            <CheckCircle size={14} /> Paid
          </span>
        );
      case "Partial":
        return (
          <span className="flex items-center w-[max-content]  gap-1 bg-yellow-100 text-yellow-700 text-xs font-medium px-2 py-1 rounded-full">
            <AlertCircle size={14} /> Partial
          </span>
        );
      default:
        return (
          <span className="flex items-center w-[max-content] gap-1 bg-gray-100 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
            Pending
          </span>
        );
    }
  };

  return (
    <div className="p-6  bg-gray-50 min-h-screen overflow-hidden">
      <div className="w-[95%] m-auto">
        <h1 className="text-2xl font-semibold text-gray-800">Fee Management</h1>
        <p className="text-sm text-gray-500 mt-1">
          Manage school fees, structures, and payment tracking
        </p>
      </div>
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
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {item.amount}
            </p>
            <span className="text-xs text-gray-500 mt-1">{item.subtitle}</span>
          </div>
        ))}
      </div>
      <div className="flex w-[95%] m-auto gap-4 mt-6 border-b border-gray-200">
        <button
          className={`pb-2 text-sm font-medium ${
            "border-b-2 border-gray-900 text-gray-900"
            //  "text-gray-500 hover:text-gray-800"
          }`}
        >
          Payment
        </button>
      </div>
      <div className="flex justify-between m-auto w-[95%] mt-[30px]  items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            Payment Records
          </h2>
          <p className="text-sm text-gray-500">
            Track all fee payments and transactions
          </p>
        </div>
      </div>
      <div className="One w-[95%]  m-auto">
       <table className="min-w-full   text-sm text-left text-gray-600">
            <thead>
              <tr className="border-b border-gray-400 text-black">
                <th className="py-3 px-4 font-medium">Student</th>
                <th className="py-3 px-4 font-medium">Fee Type</th>
                <th className="py-3 px-4 font-medium">Amount</th>
                <th className="py-3 px-4 font-medium">Payment Date</th>
                <th className="py-3 px-4 font-medium">Method</th>
                <th className="py-3 px-4 font-medium">Status</th>
                {/* <th classNareme="py-3 px-4 font-medium">Receipt</th> */}
                <th className="py-3 px-4 font-medium text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="h-[300px]  ">
              {months.length !== 0 &&Fee_Detail.Fee_Type!==undefined ? (
                months.slice(0,Last+1).map((payment,index) => (
                
                  <tr
                    key={payment}
                    className="border-b border-gray-400 hover:bg-gray-50"
                  >
                    <td className="py-[3px]  px-4">{payment}</td>
                    <td className="py-[3px] px-4">
                      { Fee_Detail.Fee_Type == undefined
                        ? "Not Assignet"
                        : Fee_Detail.Fee_Type}
                    </td>
                    <td className="py-[3px] px-4">
                      {Fee_Detail.Amount == undefined
                        ? "Not Assigned"
                        : Fee_Detail.Amount}
                    </td>
                    <td className="py-[3px] px-4">
                      {Fee_Detail.Payment_Date == undefined
                        ? "Not-Set"
                        : Date1(index)}
                    </td>
                    <td className="py-[3px] px-4">
                      {Fee_Detail.Payment_Method == undefined
                        ? "Not-Set"
                        : Fee_Detail.Payment_Method}
                    </td>
                    <td className="py-[3px] px-4">
                      {getStatusBadge(Fee_Detail.Status)}
                    </td>
                    {/* <td className="py-3 px-4">{payment.receipt}</td> */}
                    <td className="py-[8px]  mt-[10px]  px-4 text-center  flex items-center justify-center gap-3">
                    <span>

                       {
                      payment==One?(
                         <button   onClick={()=>[
                          dispatch(Payment1({Class:a.Class,Amount:Fee_Detail.Amount,Name:Bio.Name,Month:payment}))
                         ]} className=" px-[20px] py-[3px] rounded-[5px]  bg-black text-white ">
                        Pay
                        {/* <Edit2 size={16} /> */}
                      </button>
                      ):(
                         <button className=" px-[20px] py-[3px] rounded-[5px] opacity-[80%] bg-black text-white ">
                        Pay
                        {/* <Edit2 size={16} /> */}
                      </button>
                      )
                     }
                    </span>
                      {/* <button className="text-gray-600 hover:text-red-600">
                        <Trash2 size={16} />
                      </button> */}
                    </td>
                  </tr>
                ))
              ) : (
                <div className="h-[250px]  flex justify-center items-center w-[100%]">
                  <p className="text-[35px] absolute font-bold left-[50%] text-blue-400">
                    Not Found
                  </p>
                </div>
              )}
            </tbody>
          </table>
          </div>
    </div>
  );
};

export default Fee_Student11;
