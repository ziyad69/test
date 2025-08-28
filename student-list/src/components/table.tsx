
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import   { type Student } from "../utils/data"

interface props {
  student: Student[]
}


export const Tabl = (props:props)=>{
    return(
      <TableContainer component={Paper} sx={{width:800}}>
        <Table sx={{ minWidth: 650 }} aria-label="simple table">
      <TableHead>
        <TableRow>
          <TableCell>full name</TableCell>
          
          <TableCell align="right">age</TableCell>
          <TableCell align="right">email</TableCell>
          <TableCell align="right">class</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
          
           {props.student.map((item)=>{
            return(
              <TableRow>
                <TableCell >{item.fullName}</TableCell>
                
                <TableCell  align="right">{item.age}</TableCell>
                <TableCell  align="right">{item.email}</TableCell>
                <TableCell  align="right">{item.class}</TableCell>
              </TableRow>
              
             
            )
          })}
        
         
         
      </TableBody>
     </Table>
      </TableContainer>
          
    )

}
