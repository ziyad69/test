import { useEffect, useState } from "react"
import { Tabl } from "./components/table"
import { AddStudent } from "./components/textf"
import { getData } from "./api/students"
import  { type Student } from "./utils/data"
 function App() {
  
  const [student,SetStudent] = useState<Student[]>([])

 /** 
 */
   useEffect(()=>{
    getData().then((data) => {
      SetStudent(data)
    } ).catch((err)=>{
      alert(err)
    })
   },[])
  
  return (
    <>
      <Tabl student={student}/>
      <AddStudent students={student} setStudent={SetStudent}/>
    </>
    
    
   
    
  )
}

export default App
