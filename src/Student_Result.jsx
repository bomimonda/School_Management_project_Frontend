import { useState, useEffect } from "react";
import { MdOutlineSaveAlt } from "react-icons/md";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { Subject_list } from "./Redux-toolkit/AdminSlice";
import {
  Student_Result,
  Student_Result_id,
  Restul_Marks,
  value_Update,
} from "./Redux-toolkit/AdminSlice";

export default function ResultTable1() {
  let { id } = useParams();
  let dispatch = useDispatch();
  let [Termname, setTermName] = useState("First Term");
  let Result_Mark = useSelector((state) => {
    return state.Result_Mark;
  });

console.log("Result_Mark");

  console.log(Result_Mark);
  
  let Attendence = useSelector((state) => {
    return state.Student_Attendence_Date;
  });
  console.log("Attendence");

  console.log(Attendence);

  let Student1 = useSelector((state) => {
    return state.StudentList;
  });

  let filter = Student1.filter((val, ind) => {
    return val._id == id;
  });

  let Bio = useSelector((state) => {
    return state.Bio;
  });
  console.log(Bio);

  let Subjectlist = useSelector((state) => {
    return state.SubjectList;
  });

  let Empety = Subjectlist.map((val, ind) => {
    return { subject: val.name, marks: "" };
  });

  useEffect(() => {
    if (Subjectlist.length === 0 && Attendence.Class !== "") {
      dispatch(Subject_list({ id: Attendence.Class }));
      //    dispatch(Student_Result_id({ id:Bio.id, Term: Termname }));
      if (Bio.id !== "") {
        dispatch(Student_Result_id({ id: Bio.id, Term: Termname }));
      }
    }
  }, [Attendence, Bio]);

  console.log("Subject_list");

  console.log(Subjectlist);

  function percentage() {}
  const handleSubmit = (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());

    (obj.id = filter[0]._id), (obj.Class = filter[0].Studentclass);

    dispatch(Student_Result(obj));
  };

  let Student_Result_list = useSelector((state) => {
    return state.Student_Result_list;
  });

  function Hop(a) {
    setTermName(a);
  }

  useEffect(() => {
    if (!Termname || !Bio.id) return; // only run when id is available

    console.log("jajajajja");

    const Mark = Student_Result_list.filter(
      (val) => val.Studentid === Bio.id && val.Exam === Termname
    );

    if (Mark.length > 0) {
      dispatch(Restul_Marks(Mark));
    } else {
        dispatch(Student_Result_id({ id:Bio.id, Term: Termname }));
      dispatch(
        Restul_Marks([
          {
            Marks: Empety,
          },
        ])
      );
    }
  }, [dispatch, id, Termname,Restul_Marks]);

  // if (Subjectlist.length == 0 ) {
  //   return(
  //     <h1>
  //       Not Found
  //     </h1>
  //   )
  // }
  return (
    <div className="p-6  flex  from-indigo-50  to-purple-50 flex-col  gap-y-[20px] space-y-6">
      <form
        onSubmit={(e) => {
          handleSubmit(e);
        }}
      >
        <header className="flex items-center   w-[90%] m-auto justify-between bg-gray px-6 ">
          {/* Left Logo and Name */}
          <div className="flex  gap-x-[50px] items-center space-x-3">
            {/* Logo */}
            <img
              src="https://tse3.mm.bing.net/th/id/OIP.k_UdWvAoGjnxvCtmvhBCyQHaHa?pid=Api&h=220&P=0"
              className="h-[130px] block m-auto w-[130px]"
              alt=""
            />

            <div className="flex flex-col gap-y-[15px]">
              <h1 className="text-[30px] font-bold text-gray-900">
                Spring Valley Institute
              </h1>
              <p className="text-[15px] text-gray-600">
                16 West Street, WORCESTER, WR14 5JP
              </p>
            </div>
          </div>
        </header>
        <div className=" w-[90%]   rounded-md p-6 m-auto">
          <div className="space-y-2 text-[16px]">
            <p>
              <span className="font-semibold">Name of Student :</span>{" "}
              {Bio.Name}
            </p>
            <p>
              <span className="font-semibold">Class :</span> {Attendence.Class}
            </p>
            <p>
              <span className="font-semibold">Session :</span> 2025
            </p>
            <p className="flex">
              <span className="font-semibold">Exam :</span>{" "}
              <div className="one">
                <select
                  value={Termname}
                  onChange={(e) => {
                    Hop(e.target.value);
                    // setTermName(e.target.value)
                  }}
                  name="EaxmName"
                  className="border-[2px] rounded-[5px]"
                  id=""
                >
                  <option value="First Term">First-Term-Exam</option>
                  <option value="Second Term">Second-Term-Exam</option>
                  <option value="Final Term">Final-Term-Exam</option>
                </select>
              </div>
            </p>
          </div>
        </div>
        {/* Header Section */}

        {/* Table Section */}

  
       { Result_Mark.length!==0 && Result_Mark[0].marks!==""&&Subjectlist.length !== 0?
               
                
        <table className="w-[90%] m-auto border mt-[30px] border-gray-300 rounded-lg shadow-md">
          <thead className="bg-gray-200">
            <tr>
              <th className="px-4 py-2 border">Subject</th>
              <th className="px-4 py-2 border">Total Marks</th>
              <th className="px-4 py-2 border">Obtained Marks</th>
              <th className="px-4 py-2 border">Percentage</th>
              <th className="px-4 py-2 border">Status</th>
            </tr>
          </thead>
          <tbody>
            {Subjectlist.map((s, i) => {


console.log(s);

             

let obtained =
  Result_Mark.length !== 0 ? Result_Mark[i].marks: "";

let percentage =
  Result_Mark.length !== 0 
    ? ((Result_Mark[i].marks / s.total) * 100).toFixed(2)
    : "";

let status =
  percentage !== "" ? (percentage >= 40 ? "Pass" : "Fail") : "";

              return (
                <tr key={i} className="hover:bg-gray-100 cursor-pointer">
                  <td className="px-4 text-center py-2 border">{s.name}</td>
                  <td className="px-4 py-2 border text-center">{s.total}</td>
                  <td className="px-4 py-2 border">
                    <input
                      type="number"
                      required
                      name={s.subject}
                      readOnly
                      value={obtained}
                      // // value={s.obtained}
                      // defaultValue={obtained}
                      onChange={(e) => {
                        dispatch(
                          value_Update({ index: i, marks: e.target.value })
                        );
                      }}
                      className="w-[100px] m-auto block focus:outline-none  cursor-pointer border-none text-center py-1 text-[18px] rounded-md "
                      placeholder=" Marks"
                      min="0"
                      max={s.total}
                    />
                  </td>
                  <td className="px-4 py-2 border text-[19px] text-center">
                   {Result_Mark.length !== 0 ? percentage : "--"}
                  </td>
                  <td
                    className={`px-4 py-2 border text-[18px] text-center 
                   
                  `}
                  >
                    {Result_Mark.length !== 0 ? status : "--"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>:<div className="h-[400px] w-[90%] flex justify-center items-center m-auto ">
            <h1 className="text-[45px] text-blue-500 font-semibold ">
                Not Found
            </h1>
            </div>}
      </form>
    </div>
  );
}
