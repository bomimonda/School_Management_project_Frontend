import React from "react";
import { useDispatch } from "react-redux";
import { Filter_Role } from "./Redux-toolkit/AdminSlice";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import { useEffect } from "react";
export default function AddUserForm() {
  let navigate = useNavigate();
  let Role = useSelector((state) => {
    return state.Bio;
  });

  console.log("RRRRR");

  console.log(Role);

  let dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();

    let formData = new FormData(e.target);
    let obj = Object.fromEntries(formData.entries());
    console.log(obj);

    dispatch(Filter_Role(obj));
    // console.log("Form Data:", formData);
    // You can call your API here
  };

  let a = localStorage.getItem("Token11");
 let Role11=localStorage.getItem("Role11")
  useEffect(() => {
    console.log("Hello");
    console.log("Role");
    console.log(Role);

    console.log(a);

    if (a!==""&&Role11=="Admin"&&a!==null&&Role11!==null) {
      navigate("/Dashboard");
    }else if(a!==""&&Role11=="Student"&&a!==null&&Role11!==null){
          navigate("/Student");
    }else if(a!==""&&Role11=="Teacher"&&a!==null&&Role11!==null){
          navigate("/Teacher");
    }

    return () => {};
  }, [a]);


  if (a!==""&&a!==null&&Role11!==""&&Role11!==null) {
    return
  }


  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-50">
      {/* Card with bigger shadow */}
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-md p-6 transition-all duration-300 hover:shadow-[0_10px_40px_rgba(0,0,0,0.25)]">
        {/* Header */}
        <div className="flex justify-between flex-col-reverse gap-y-[20px] pb-3">
          <h2 className="text-[22px] m-auto font-montserrat font-semibold ">
            Broad Vision School Portal
          </h2>

          <img
            src="https://tse3.mm.bing.net/th/id/OIP.k_UdWvAoGjnxvCtmvhBCyQHaHa?pid=Api&h=220&P=0"
            alt="logo"
            className="w-[105px] block m-auto h-[105px]"
          />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 pb-[19px] space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email"
              autoComplete="off"
              className="mt-1 w-full text-[15px] border py-[5px] rounded-[5px] p-2 outline-none "
              required
            />
          </div>

          {/* Portal ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Portal ID
            </label>
            <input
              type="text"
              name="portalId"
              placeholder="Enter portal ID"
                pattern="^(TE|AD|ST)[0-9]+$"

              title="Portal ID must start with TE or ST"
              autoComplete="off"
              className="mt-1 w-full text-[15px] border py-[5px] rounded-[5px] p-2 outline-none "
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-[20px] text-[15px] bg-black text-white py-2 rounded-lg hover:bg-gray-800"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
