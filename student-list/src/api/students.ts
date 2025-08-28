import { type Student } from "../utils/data";


export const getData = async () => {
    try{
       const response = await fetch('http://localhost:5000/students');
        if(!response.ok){
            throw new Error(`${response.statusText}:${response.status}`)
        }
      
       return await response.json();;
    }catch(err){
        
        throw err
    }
    
}

export const addStudent = async (student: Student) =>{
    const response = await fetch("http://localhost:5000/students",
        {
            method:"POST",
             body:JSON.stringify(student),
              headers:{
                "content-type":"application/json"
              }
        }
    )
    
    return await response.json();
}

 