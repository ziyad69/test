import {Paper,TextField} from '@mui/material';
import Button from '@mui/material/Button';
import { useEffect,  useState, type ChangeEvent, type Dispatch } from 'react';
import type { Student } from '../utils/data';
import { addStudent } from '../api/students';
interface props {
    students:Student[],
    setStudent:Dispatch<React.SetStateAction<Student[]>>
}

export const AddStudent = (prop:props)=>{
    const intialValue = {fullName:"",age:0,email:"",class:""}
    let [arr,setarr] = useState(intialValue)   
      const handelChange = (e: ChangeEvent<HTMLInputElement>) => {
        setarr({...arr,[e.target.name]:e.target.value})
        
      }
      
       
     const handelSubmit = () =>{
     prop.setStudent([...prop.students,arr])
     addStudent(arr)
    setarr(intialValue)
    
     }
     useEffect(()=>{
        if(arr.fullName ==="admin"){
            alert("this data is unpermissioblue")
        }
     },[arr.fullName])

    return(
   <Paper sx={{
    width:"300px",
    marginTop:"20px",
    marginLeft:"50px",
    display:"flex" ,
    flexDirection:"column" ,
    gap:"20px"}}>
   <TextField 
   value={arr.fullName}
   onChange={handelChange} 
   id="filled-basic" 
   label="name" 
   name="fullName"
   variant="filled" 
     />
   <TextField
    value={arr.age}
    onChange={handelChange} 
    id="filled-basic" 
    label="age" 
    name="age" 
    variant="filled"
     />
   <TextField 
   value={arr.email}
   onChange={handelChange}
   id="filled-basic" 
   label="email" 
   name="email" 
   variant="filled" 
   />
   <TextField 
   value={arr.class}
   onChange={handelChange} 
   id="filled-basic" 
   label="class" 
   name="class" 
   variant="filled" 
   />
      <Button  
      onClick={handelSubmit} 
      variant="contained" 
      disableElevation>
      submit
    </Button>
   </Paper>   
    
    )
}