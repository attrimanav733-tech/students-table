import { useState, useEffect } from "react";
import "./App.css";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

const [students, setStudents] = useState([]);
const [editStudent, setEditStudent] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(()=>{
setTimeout(()=>{
setLoading(false)
},1000)
},[])

const addStudent = (student) => {

if(editStudent){

setStudents(
students.map((s)=>
s.id === editStudent.id ? {...student, id: editStudent.id} : s
)
)

setEditStudent(null)

}else{

setStudents([...students,{...student,id:Date.now()}])

}

}

const deleteStudent = (id) => {

if(window.confirm("Are you sure?")){
setStudents(students.filter((s)=> s.id !== id))
}

}

const handleEdit = (student) => {
setEditStudent(student);
};

if(loading){
return <h2>Loading Students...</h2>
}

return (

<div style={{padding:"20px"}}>

<h1>Students Table</h1>

<StudentForm
addStudent={addStudent}
editStudent={editStudent}
/>

<StudentTable
students={students}
deleteStudent={deleteStudent}
handleEdit={handleEdit}
/>

</div>

)

}

export default App;