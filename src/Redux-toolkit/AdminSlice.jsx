import { createSlice, createAsyncThunk, current } from "@reduxjs/toolkit";
import axios from "axios";

import { Navigate } from "react-router-dom";

export let Fee_Adds = createAsyncThunk("/Fee_Add", async (a) => {
  let res = await axios.post(`http://localhost:2000/Fee_Add`, a);
  console.log(res);
  return res.data;
});

export let Class_Student = createAsyncThunk("Class_Student", async (a) => {
  console.log(a);
  console.log("Filter hhahah");
  if (a.reason == "Fee") {
    console.log("One");
    let res = await axios.post(`http://localhost:2000/Class_Filter`, a);
    //  console.log(res);

    return { data1: res.data, reason: "Fee" };
  } else {
    console.log("TWO");
    let res = await axios.post(`http://localhost:2000/Class_Filter`, a);
    //  console.log(res);

    return { data1: res.data, reason: "Student" };
  }
});

export let Student_Attendence_Get = createAsyncThunk(
  "Student_Attendence_Get",
  async (a) => {
    let res = await axios.post(
      `http://localhost:2000/Student_Attendence_Get`,
      a
    );
    console.log(res.data);

    return {
      Class: res.data.Class,
      data: res.data.data,
    };
  }
);

export let Teacher_Data_Load = createAsyncThunk(
  "/Teacher-Data-Load",
  async () => {
    console.log("good");
    let res = await axios.get(`http://localhost:2000/Teacherload`);
    console.log(res.data);
    if (res.data.successfull == true) {
      return res.data.data;
    }
  }
);

export let Token_verify = createAsyncThunk("/Token_verify", async () => {
  const token = localStorage.getItem("Token11");
  try {
    let res = await axios.get("http://localhost:2000/Dashboard", {
      headers: {
        Authorization: `Bearer ${token}`, // <-- send token here
      },
    });

    if (res.data.role !== undefined) {
      return {
        Name: res.data.Teacher,
        role: res.data.role,
        email: res.data.email,
        id: res.data.id,
      };
    }
  } catch (error) {
    console.log("hooop");

    console.log(error.response.data.message);
    if (error.response.data.message == "Invalid or expired token") {
      localStorage.setItem("Token11", "");
      localStorage.setItem("Role11", "");
    }
  }
});

export let Class_Data_Delete = createAsyncThunk(
  "/Clasa_Data_Delete",
  async (a) => {
    console.log(a);

    let res = await axios.delete(
      `http://localhost:2000/ClassDelete/${a.id}`,
      a
    );

    return res.data.data;
  }
);

export let Student_Data_Delete = createAsyncThunk(
  "/Student_Data_Delete",
  async (a) => {
    console.log(a);

    let res = await axios.delete(
      `http://localhost:2000/StudentDelete/${a.id}`,
      a
    );

    return res.data.data;
  }
);

export let Teacher_Data_Delete = createAsyncThunk(
  "/Teacher_Data_Delete",
  async (a) => {
    console.log(a);

    let res = await axios.delete(
      `http://localhost:2000/TeacherDelete/${a.id}`,
      a
    );

    return res.data.data;
  }
);

export let Student_Data_Load = createAsyncThunk(
  "/Student-Data-Load",
  async (_, thunkAPI) => {
    console.log("good");
    console.trace("🧭 Student_Data_Load called!");
    console.log("Student_Data_Load called by:", thunkAPI.getState());
    let res = await axios.get(`http://localhost:2000/Studentload`);
    return res.data.Data;
  }
);

export let Class_Data_Load = createAsyncThunk("/Class-Data-Load", async () => {
  console.log("good");

  let res = await axios.get(`http://localhost:2000/Classload`);
  return res.data.data;
});

export let Teacherdata = createAsyncThunk("/Teacher", async (a, b) => {
  console.log(a);

  try {
    let res = await axios.post(`http://localhost:2000/Teacher`, a);
    console.log(res.data);

    if (res.data.successfull == true) {
      return res.data.data;
    }
  } catch (error) {
    console.log(error);
  }
});

export let Classdata = createAsyncThunk("/Class", async (a, b) => {
  console.log(a);

  let res = await axios.post(`http://localhost:2000/Class`, a);
  // console.log(res.data);
  return res.data.data;
});

export let Studentdata = createAsyncThunk("/Student", async (a, b) => {
  console.log(a);

  let res = await axios.post(`http://localhost:2000/Student`, a);
  // console.log(res.data);
  return res.data.Data;
});

export let Student_Data_Update = createAsyncThunk(
  "/Student_Data_Update",
  async (a, b) => {
    console.log("ssss");

    console.log(a);

    let res = await axios.patch(
      `http://localhost:2000/StudentUpdate/${a.id}`,
      a.data
    );
    console.log(res.data);
    return res.data.Data;
  }
);

export let Teacher_Data_Update = createAsyncThunk(
  "/Teacher_Data_Update",
  async (a, b) => {
    console.log(a);

    let res = await axios.patch(
      `http://localhost:2000/TeacherUpdate/${a.id}`,
      a.data
    );
    // console.log(res.data);
    return res.data.data;
  }
);

export let Class_Data_Update = createAsyncThunk(
  "/Class_Data_Update",
  async (a, b) => {
    console.log("pppphfhhf");

    console.log(a);

    let res = await axios.patch(
      `http://localhost:2000/ClassUpdate/${a.id}`,
      a.data
    );
    // console.log(res.data);
    return res.data.data;
  }
);

export let Subject_list = createAsyncThunk("/Subject_list", async (a) => {
  let res = await axios.post(`http://localhost:2000/Subject-list`, a);
  console.log("hooopppppp");
  
  console.log(res);
  return res.data.data;
});

export let Filter_Role = createAsyncThunk("/Filter_Role", async (a) => {
  console.log("pppphfhhf");

  console.log(a);

  let res = await axios.post(`http://localhost:2000/FilterRole`, a);

  console.log(res.data);
  localStorage.setItem("Token11", res.data.Token);
  localStorage.setItem("Role11", res.data.role);

  return {
    Name: res.data.Teacher,
    role: res.data.role,
  };
});

export let Student_Attendence = createAsyncThunk(
  "/Student_Attendence",
  async (a) => {
    let res = await axios.post(`http://localhost:2000/Attendence`, a);

    // console.log(res.data.data);
    return res.data.data;
  }
);

export let Attendence_Sheet = createAsyncThunk(
  "/Attendence_Sheet",
  async (a) => {
    console.log(a);

    let c = a.Attendence.map((val, ind) => {
      return { id: val._id, status: val.checked };
    });
    a.Attendence = c;
    console.log(a);

    let res = await axios.post(`http://localhost:2000/Attenence_Sheet`, a);

    return res.data.data;
  }
);

export let Attendance_Get = createAsyncThunk("/Attendance_Get", async (a) => {
  console.log("wello");

  console.log(a);

  let res = await axios.post(`http://localhost:2000/AttendenceGet`, a);

  console.log(res);
  return res.data.data;
});

export let Student_Result = createAsyncThunk("/Student_Result", async (a) => {
  console.log("wello");

  console.log(a);

  let res = await axios.post(`http://localhost:2000/Student-Result`, a);
  console.log(res.data.data[0].Marks);
  return res.data.data[0].Marks;

  // console.log(res);
  //   return res.data.data
});

export let Student_Result_id = createAsyncThunk(
  "/Student_Result_id",
  async (a) => {
    console.log("wello");

    console.log(a);

    let res = await axios.post(`http://localhost:2000/Student_Result_id`, a);
    console.log("healp");

    console.log(res.data.data);

    // console.log(res);
    return res.data;
  }
);







// /Feedatafilter


export let Fee_filter=createAsyncThunk("/Fee_filter",async(a)=>{
  console.log("wello");
  
  console.log(a);
  
let res = await axios.post(`http://localhost:2000/Feedatafilter`, a);
console.log(res);

return res.data

})



export let Attendance_Message = createAsyncThunk(
  "/Attendence_Message",
  async (a) => {
    console.log("wello");

    console.log(a);

    let res = await axios.post(`http://localhost:2000/Attendence_Message`, a);
    console.log(res);

    console.log(res.data.data);

    // console.log(res);
    // return res.data
  }
);







export let Payment1 = createAsyncThunk(
  "/Payment1",
  async (a) => {
 

    let res = await axios.post(`http://localhost:2000/Payment`, a);
    console.log(res);
    if (res.status==200) {
         window.location.href=res.data.url
    }

   
  }
);

let AdminDashboard = createSlice({
  name: "AdminDashboard",
  initialState: {
    Field: [],
    Student_Attendence_Date: {
      Class: "",
      data: [],
    },
    Teacher: [],
    Class: [],
    SubjectList: [],
    Student: [],
    Update: [],
    StudentList: [],
    Student_Result_list: [],
    Attendence_detail: {
      date: "",
      Present: 0,
      Absent: 0,
      Late: 0,
      Excused: 0,
    },
    Role: "",
    Fee_Class: "Class  1",
    Student_Class: "Class  1",
    Fee_Detail:{},
    Bio: {
      Name: "",
      role: "",
      email: "",
      id: "",
    },
    date: "",
    Result_Mark: [],
    Fee_Student: [],
    AdminManagementForm: {
      checked: false,
      role: "",
    },

    Management: [
      {
        role: "Class",
        data: [
          {
            class: "10A",
            grade: "Grade 10",
            homeroom: "Room 101",
            teacher: "Sarah Johnson",
            enrolled: 28,
            capacity: 30,
            year: "2024-2025",
            term: "Semester 1",
          },
          {
            class: "9B",
            grade: "Grade 9",
            homeroom: "Room 205",
            teacher: "Michael Brown",
            enrolled: 24,
            capacity: 25,
            year: "2024-2025",
            term: "Semester 1",
          },
          {
            class: "11A",
            grade: "Grade 11",
            homeroom: "Room 304",
            teacher: "Emily Davis",
            enrolled: 26,
            capacity: 28,
            year: "2024-2025",
            term: "Semester 1",
          },
        ],
      },
      {
        role: "Teacher",
        data: [
          {
            id: 1,
            name: "Sarah Johnson",
            email: "sarah.johnson@school.edu",
            subject: "Mathematics",
            department: "Science",
            hireDate: "2020-08-15",
            status: "Active",
          },
          {
            id: 2,
            name: "Michael Brown",
            email: "michael.brown@school.edu",
            subject: "English Literature",
            department: "Humanities",
            hireDate: "2019-09-01",
            status: "Active",
          },
          {
            id: 3,
            name: "Emily Davis",
            email: "emily.davis@school.edu",
            subject: "Physics",
            department: "Science",
            hireDate: "2021-01-10",
            status: "Active",
          },
        ],
      },
      {
        role: "Student",
        data: [
          {
            name: "John Doe",
            email: "john.doe@email.com",
            grade: "Grade 10",
            class: "10A",
            enrollmentDate: "2024-01-15",
            status: "Active",
          },
          {
            name: "Jane Smith",
            email: "jane.smith@email.com",
            grade: "Grade 9",
            class: "9B",
            enrollmentDate: "2024-01-20",
            status: "Active",
          },
          {
            name: "Mike Johnson",
            email: "mike.johnson@email.com",
            grade: "Grade 11",
            class: "11A",
            enrollmentDate: "2024-02-01",
            status: "Active",
          },
        ],
      },
    ],
  },

  reducers: {
    value_Update: (state, action) => {
      console.log("Hooppp999999999");
      const { index, marks } = action.payload;
      console.log(action.payload);
      console.log(current(state.Result_Mark));
      // console.log(mark1);
      

      state.Result_Mark[index].marks = marks;

      // current(state.Result_Mark)[0].Marks[index].marks=marks
      // console.log("Osss");

      console.log(current(state));
    },

    Restul_Marks: (state, action) => {
      console.log("Hello 99");

      // console.log(action.payload);
      // if (action.payload.length !== 0) {
      //   state.Result_Mark = action.payload[0].Marks;
      // } else {
      //   state.Result_Mark = Array.from({ length: 7 }, () => ({
      //     index: "",
      //     marks: "",
      //   }));
      // }
    },
    SelectedField: (state, action) => {
      state.Field = action.payload;
    },

    StudentList1: (state, action) => {
      console.log("Attendence");

      console.log(action.payload);
      let { data, status } = action.payload;

      let a = current(state.StudentList).map((val, ind) => {
        if (val._id == data) {
          return { ...val, checked: status };
        }
        return val;
      });
      console.log("han g");

      console.log(a);
      state.StudentList = a;
    },
    ParticularForm: (state, action) => {
      console.log("jjajaja");

      console.log(action.payload);

      state.AdminManagementForm = action.payload;
      state.Update = [];
      console.log(current(state));
    },

    Update: (state, action) => {
      let { data, role } = action.payload;
      state.Update = [data];

      state.AdminManagementForm = { checked: true, role };
      console.log(current(state));
    },

    Feefilter: (state, action) => {
      state.Fee_Class = action.payload;
    },
    Student_filter_Class: (state, action) => {
      state.Student_Class = action.payload;
    },
  },

  extraReducers: (builder) => {


     builder.addCase(Fee_filter.fulfilled, (state, action) => {
      console.log(state);
      console.log(action.payload);
      state.Fee_Detail=action.payload
      console.log('State');

      console.log(current(state));
      
      
      // state.Result_Mark = action.payload;
    });

    builder.addCase(Student_Result.fulfilled, (state, action) => {
      console.log(state);
      console.log(action.payload);
      state.Result_Mark = action.payload;
    });

    builder.addCase(Fee_Adds.fulfilled, (state, action) => {
      console.log(action);

      state.Fee_Student = action.payload.data;
      console.log(current(state));
    });

    builder.addCase(Class_Student.fulfilled, (state, action) => {
      console.log("Case");

      console.log(state);
      console.log(action.payload);

      if (action.payload.reason == "Student") {
        state.Student = action.payload.data1.data;
      } else {
        state.Fee_Student = action.payload.data1.data;
      }
      console.log(current(state));
    });

    builder.addCase(Student_Result_id.fulfilled, (state, action) => {
      console.log("Hop");
      console.log(action.payload);

      console.log(action.payload.data[0]);
      if (action.payload.data[0] !== undefined) {
        let chheck = state.Student_Result_list.some((val, ind) => {
          if (
            val.Exam == action.payload.data[0].Exam &&
            val.Studentid == action.payload.data[0].Studentid
          ) {
            return true;
          } else {
            return false;
          }
        });
        console.log("chheck");

        console.log(chheck);

        if (chheck == false) {
          // state.Student_Result_list=action.payload.data[0].Marks
          state.Result_Mark = action.payload.data[0].Marks;
        } else {
          // state.Result_Mark=[]
        }
      }else{
        console.log("Helllllllloooooooooooooooooooo");
        // console.log(current(state.SubjectList));
        let c=current(state.SubjectList).map((val,ind)=>{
          return {...val,marks:""}
        })
        // console.log(c);
        state.Result_Mark=c
        
      }
      console.log("lpppppp");

      console.log(current(state));
    });

    builder.addCase(Subject_list.fulfilled, (state, action) => {
      console.log(action.payload);

      state.SubjectList = action.payload;
      console.log(current(state));
      

      //  state.Result_Mark=action.payload
    });

    builder.addCase(Attendance_Get.fulfilled, (state, action) => {
      console.log(action);
      console.log(state);
      let a = current(state.StudentList).map((val) => {
        let match = action.payload.Attendence.find(
          (val1) => val1.id === val._id
        );

        return match
          ? { ...val, checked: match.status }
          : { ...val, checked: false };
      });

      console.log(a);

      let v = {
        Present: 0,
        Absent: 0,
        Late: 0,
        Excused: 0,
      };
      console.log(v);

      action.payload.Attendence.forEach((val, ind) => {
        console.log(val);
        if (v[val.status] !== undefined) {
          console.log(v[val.status] + 1);

          v[val.status]++;
        }
      });

      console.log(v);
      v.date = action.payload.Date;
      state.Attendence_detail = v;

      state.StudentList = a;
      console.log("hogia");
      console.log(current(state));
    });

    builder.addCase(Student_Attendence_Get.fulfilled, (state, action) => {
      console.log("Hopappa");

      console.log(action.payload);

      console.log(state);
      state.Student_Attendence_Date = action.payload;
    });

    builder.addCase(Attendence_Sheet.fulfilled, (state, action) => {
      state.Attendence_detail = action.payload;
    });
    builder.addCase(Student_Attendence.fulfilled, (state, action) => {
      console.log("payload");
      console.log("Hooaooaooaoa");

      console.log(action.payload);

      let a = action.payload.map((val, ind) => {
        console.log("bbsbbs");

        return { ...val, checked: false };
      });

      state.StudentList = a;
    });

    builder.addCase(Token_verify.fulfilled, (state, action) => {
      console.log("papappapa");
      console.log(action);

      state.Bio = action.payload;
    });

    builder.addCase(Filter_Role.fulfilled, (state, action) => {
      state.Bio = action.payload;
    });

    builder.addCase(Teacher_Data_Update.fulfilled, (state, action) => {
      console.log(action.payload);

      let a = current(state.Teacher).map((val, ind) => {
        if (action.payload._id == val._id) {
          return action.payload;
        } else {
          return val;
        }
      });
      console.log(a);
      state.Teacher = a;
      state.AdminManagementForm = {
        checked: false,
        role: "",
      };
    });

    builder.addCase(Student_Data_Update.fulfilled, (state, action) => {
      console.log(action.payload);

      let a = current(state.Student).map((val, ind) => {
        if (action.payload._id == val._id) {
          return action.payload;
        } else {
          return val;
        }
      });
      console.log(a);
      state.Student = a;
      state.AdminManagementForm = {
        checked: false,
        role: "",
      };
    });

    builder.addCase(Class_Data_Update.fulfilled, (state, action) => {
      console.log(action.payload);

      console.log(current(state));

      let a = current(state.Class).map((val, ind) => {
        console.log("aa");

        // console.log(val);

        if (action.payload._id == val._id) {
          return action.payload;
        } else {
          return val;
        }
      });

      state.Class = a;
      state.AdminManagementForm = {
        checked: false,
        role: "",
      };
    });

    builder.addCase(Class_Data_Delete.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);
      let a = current(state.Class).filter((val, ind) => {
        console.log(val);
        return action.payload._id !== val._id;
      });

      state.Class = a;
    });

    builder.addCase(Student_Data_Delete.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);
      let a = current(state.Student).filter((val, ind) => {
        console.log(val);
        return action.payload._id !== val._id;
      });

      state.Student = a;
    });

    builder.addCase(Teacher_Data_Delete.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);
      let a = current(state.Teacher).filter((val, ind) => {
        console.log(val);
        return action.payload._id !== val._id;
      });

      state.Teacher = a;
    });

    builder.addCase(Student_Data_Load.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Student = action.payload;
      console.log("hello");

      console.log(current(state));
    });

    builder.addCase(Teacher_Data_Load.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Teacher = action.payload;
      console.log("hello");

      console.log(current(state));
    });

    builder.addCase(Class_Data_Load.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Class = action.payload;
      console.log("hello");

      console.log(current(state));
    });

    builder.addCase(Studentdata.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Student = [...state.Student, action.payload];
      console.log("hello");

      console.log(current(state));
    });
    builder.addCase(Teacherdata.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Teacher = [...state.Teacher, action.payload];
      console.log("hello");

      console.log(current(state));
    });
    builder.addCase(Classdata.fulfilled, (state, action) => {
      console.log(state);
      console.log(action);

      state.Class = [...state.Class, action.payload];
      console.log("hello");

      console.log(current(state));
    });
  },
});

export let {
  SelectedField,
  ParticularForm,
  Update,
  StudentList1,
  Restul_Marks,
  value_Update,
  Feefilter,
  Student_filter_Class,
} = AdminDashboard.actions;
export default AdminDashboard.reducer;
