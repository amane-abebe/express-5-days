const express = require("express");
const app = express();


let students = [
              {id:101,name:"Abebe",age:21},
              {id:102,name:"Hana",age:21} 
];
app.patch("/students/:id",(req,res) =>{
              const id = Number(req.params.id);
              const newAge = req.body.age;

              const student = students.find(s => s.id === id);

              if(!student){
                            return res.status(404).json({message:"Student not found"});
              }

              student.age = newAge;

              res.json({
                            message:"Student updated ",
                            data: student

              });
});
app.put("/students/:id",(req,res) =>{
              const id = Number(req.params.id);
              const {name,age} = req.body;

              const index = students.findIndex(s => s.id === id);

              if(index ===-1){
                            return res.status(404).json({message:"Student not found"});
              }

              students[index] = {id,name,age};

              res.json({
                            message:"Student replaced successfully ",
                            data: students[index]

              });
});

app.delete("/students/:id",(req,res) =>{
              const {id} = req.params;
             const studentId = Number(id);

              const index = students.findIndex(s => s.id === studentId);

              if(index ===-1){
                            return res.status(404).json({message:"Student not found"});
              }

              const [deletedStudent] = students.splice(index,1);

              res.json({
                            message:"Student deleted successfully ",
                            data: deletedStudent

              });
});
app.get("/students", (req,res)=>{
              res.json({
                            message:"All students",
                            data: students
              });
});
app.listen(3000,'0.0.0.0', () => {
              console.log("Server running on port 3000")
});