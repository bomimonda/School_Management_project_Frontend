import { useEffect } from "react";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import {
  ParticularForm,
  Feefilter,
  Class_Student,
  Student_filter_Class,
} from "./Redux-toolkit/AdminSlice";

const PaymentRecords = () => {
  let dispatch = useDispatch();
  let Fee_Class = useSelector((state) => {
    return state.Fee_Class;
  });

  console.log(Fee_Class);
  let Student1 = useSelector((state) => {
    return state.Fee_Student;
  });
  console.log(Student1);

  useEffect(() => {
    dispatch(Class_Student({ Class: Fee_Class, reason: "Fee" }));

    return () => {};
  }, []);

  const payments = [
    {
      id: 1,
      student: "John Doe",
      feeType: "Tuition Fee",
      amount: "₹5,000",
      date: "2024-07-25",
      method: "Bank Transfer",
      status: "Paid",
      receipt: "RCP001",
    },
    {
      id: 2,
      student: "Jane Smith",
      feeType: "Tuition Fee",
      amount: "₹2,500",
      date: "2024-07-28",
      method: "Cash",
      status: "Partial",
      receipt: "RCP002",
    },
    {
      id: 3,
      student: "John Doe",
      feeType: "Tuition Fee",
      amount: "₹5,000",
      date: "2024-07-25",
      method: "Bank Transfer",
      status: "Paid",
      receipt: "RCP001",
    },
    {
      id: 4,
      student: "Jane Smith",
      feeType: "Tuition Fee",
      amount: "₹2,500",
      date: "2024-07-28",
      method: "Cash",
      status: "Partial",
      receipt: "RCP002",
    },
    {
      id: 5,
      student: "John Doe",
      feeType: "Tuition Fee",
      amount: "₹5,000",
      date: "2024-07-25",
      method: "Bank Transfer",
      status: "Paid",
      receipt: "RCP001",
    },
    {
      id: 6,
      student: "Jane Smith",
      feeType: "Tuition Fee",
      amount: "₹2,500",
      date: "2024-07-28",
      method: "Cash",
      status: "Partial",
      receipt: "RCP002",
    },
  ];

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
    <div className="p-6 bg-gray-50 h-[100px]">
      <div className="bg-white p-5 h-[425px] overflow-y-scroll  rounded-2xl shadow-sm border">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Payment Records
            </h2>
            <p className="text-sm text-gray-500">
              Track all fee payments and transactions
            </p>
          </div>
          <button
            onClick={() => {
              dispatch(
                ParticularForm({
                  checked: true,
                  role: "Fee",
                })
              );
            }}
            className="flex items-center text-[14px] gap-2 bg-gray-900 text-white px-4 py-2 rounded-xl hover:bg-gray-800 transition"
          >
            <Plus size={15} /> Record Payment
          </button>
        </div>

        {/* Search */}
        <div className="one flex justify-between pr-[30px] flex-wrap  items-center">
          <div className="relative   w-[350px] mb-4">
            <Search
              size={18}
              className="absolute left-3 top-2.5 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search payments..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg  bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </div>
          <select
            name=""
            value={Fee_Class}
            onChange={(e) => {
              dispatch(Feefilter(e.target.value));
              dispatch(Class_Student({ Class: e.target.value, reason: "Fee" }));
            }}
            className="pr-[40px] border-[2px] rounded-[6px] border-black pl-[10px]"
            id=""
          >
            <option value="Class  1">Class 1</option>
            <option value="Class  2">Class 2</option>
            <option value="Class  3">Class 3</option>
            <option value="Class  4">Class 4</option>
            <option value="Class  5">Class 5</option>
            <option value="Class  6">Class 6</option>
            <option value="Class  7">Class 7</option>
            <option value="Class  8">Class 8</option>
            <option value="Class  9">Class 9</option>
            <option value="Class  10">Class 10</option>
          </select>
        </div>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full  text-sm text-left text-gray-600">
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
              {Student1.length !== 0 ? (
                Student1.map((payment) => (
                  <tr
                    key={payment.id}
                    className="border-b border-gray-400 hover:bg-gray-50"
                  >
                    <td className="py-[3px]  px-4">{payment.Student}</td>
                    <td className="py-[3px] px-4">
                      {payment.Fee_Type == undefined
                        ? "Not Assignet"
                        : payment.Fee_Type}
                    </td>
                    <td className="py-[3px] px-4">
                      {payment.Amount == undefined
                        ? "Not Assigned"
                        : payment.Amount}
                    </td>
                    <td className="py-[3px] px-4">
                      {payment.Payment_Date == undefined
                        ? "Not-Set"
                        : payment.Payment_Date}
                    </td>
                    <td className="py-[3px] px-4">
                      {payment.Payment_Method == undefined
                        ? "Not-Set"
                        : payment.Payment_Method}
                    </td>
                    <td className="py-[3px] px-4">
                      {getStatusBadge(payment.Status)}
                    </td>
                    {/* <td className="py-3 px-4">{payment.receipt}</td> */}
                    <td className="py-3 mt-[30px]  px-4 text-center  flex items-center justify-center gap-3">
                      <button className="text-gray-600 hover:text-blue-600">
                        <Edit2 size={16} />
                      </button>
                      <button className="text-gray-600 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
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
    </div>
  );
};

export default PaymentRecords;
