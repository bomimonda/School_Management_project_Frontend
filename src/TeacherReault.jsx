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

export default function ResultTable() {
  let { id } = useParams();
  let dispatch = useDispatch();
  let [Termname, setTermName] = useState("First Term");
  let Result_Mark = useSelector((state) => {
    return state.Result_Mark;
  });

console.log("Rea");

  console.log(Result_Mark);
  

  

  let Student1 = useSelector((state) => {
    return state.StudentList;
  });

  
  let filter = Student1.filter((val, ind) => {
    return val._id == id;
  });
  

  let Bio = useSelector((state) => {
    return state.Bio;
  });

  

  let Subjectlist = useSelector((state) => {
    return state.SubjectList;
  });
  

  let Empety=Subjectlist.map((val,ind)=>{
       return  {subject: val.name, marks: '', }
  })


  
  

  useEffect(() => {
    if (filter.length > 0 && Subjectlist.length === 0) {
      dispatch(Subject_list({ id: filter[0].Studentclass }));
    }
  }, [dispatch, filter, Subjectlist]);


  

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
    if (!id || !Termname) return; // only run when id is available
  

    const Mark = Student_Result_list.filter(
      (val) => val.Studentid === id && val.Exam === Termname
    );

    if (Mark.length > 0) {
      dispatch(Restul_Marks(Mark));
    } else {
      dispatch(Student_Result_id({ id, Term: Termname }));
      dispatch(
        Restul_Marks([{
          Marks:Empety
        }])
      );
    }
  }, [dispatch, id, Termname]);

  // console.log(Mark[0].Marks);

  if (filter.length == 0) {
    return;
  }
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
          <button
            type="submit"
            // onClick={handleSubmit}
            className=" py-[5px] text-[14px] gap-x-[5px] px-[5px] flex items-center bg-black text-white rounded-lg shadow hover:bg-blue-700"
          >
            Save Result
            {/* <MdOutlineSaveAlt  className="text-[14px]"/> */}
          </button>
        </header>
        <div className=" w-[90%]   rounded-md p-6 m-auto">
          <div className="space-y-2 text-[16px]">
            <p>
              <span className="font-semibold">Name of Student :</span>{" "}
              {filter[0].Student}
            </p>
            <p>
              <span className="font-semibold">Class :</span>{" "}
              {filter[0].Studentclass}
            </p>
            <p>
              <span className="font-semibold">Session :</span>{" "}
              {filter[0].Data[0].Enrollment.slice(0, 4)}-
              {Number(filter[0].Data[0].Enrollment.slice(0, 4)) + 1}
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


let obtained =
  Result_Mark.length !== 0 ? Result_Mark[i].marks: "";
  console.log("obt");
  
  console.log(obtained);
  let mp=(Number(obtained)/s.total)*100
  console.log(mp);
  
  

let percentage =
  Result_Mark.length !== 0 
    ? ((Number(Result_Mark[i].marks) / s.total) * 100).toFixed(2)
    : "";


    console.log(percentage);
    

let status =
  percentage !== "" ? (percentage >= 40 ? "Pass" : "Fail") : "";

             


              return (
                <tr key={i} className="hover:bg-gray-100">
                  <td className="px-4 text-center py-2 border">{s.name}</td>
                  <td className="px-4 py-2 border text-center">{s.total}</td>
                  <td className="px-4 py-2 border">
                    <input
                      type="number"
                      required
                      name={s.name}
                      value={obtained}
                      // value={s.obtained}
                      // defaultValue={obtained}
                      onChange={(e) => {
                        dispatch(
                          value_Update({ index: i, marks:e.target.value })
                        );
                      }}
                      className="w-[100px] m-auto block  text-center py-1 text-[18px] rounded-md focus:ring focus:ring-blue-200"
                      placeholder=" Marks"
                      min="0"
                      // max={s.marks}
                    />
                  </td>
                  <td className="px-4 py-2 border text-[19px] text-center">
                    {Result_Mark.length>0  ?  percentage : "--"}
                  </td>
                  <td
                    className={`px-4 py-2 border text-[18px] text-center 
                   
                  `}
                  >
                    {Result_Mark.length !== 0? status : "--"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </form>
    </div>
  );
}
