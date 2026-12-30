const express=require("express");
const app=express();
const port=3000;
//middleware:Read incoming JSON data
app.use(express.json());
//Temporary student data
let students=[
    {id:1,
     name:"Rahul",
     age:20,
     course:"B.Tech"
    },
{
    id:2,
    name:"Ramesh",
    age:21,
    course:"IT"
}
];
let nextId=3;
//Home route
app.get("/",(req,res)=>{
    res.send("Welcome to the Student Management Rest API");
});
//1.Get:Retrieve all
app.get("/api/students",(req,res)=>{
    res.status(200).json({
        message:"Students retrieved successfully",
        data:students
    });
});
//2.Get:Retrieve student by Id
app.get("/api/students/:id",(req,res)=>{
    const id=Number(req.params.id);
    const student=students.find(s=>s.id===id);
    if(!Number.isInteger(id)||id<=0){
        return res.status(400).json({message:"Invalid student ID"});
    }
    if(!student){
        return res.status(404).json({message:"Student not found"});
    }
    res.status(200).json({
        message:"Student found",
        data:student
    });
});
//3.POST:ADd new student
app.post("/api/students",(req,res)=>{
    const {name,age,course}=req.body||{};
    if (typeof name!=="string"||!name.trim()||typeof age!=="number"||age<=0||typeof course!=="string"||!course.trim()){
        return res.status(400).json({message:"Please Provide a valid name,age and course"});
    }
    const newStudent={
        id:nextId++,
        name:name.trim(),
        age:age,
        course:course.trim()
    };
    students.push(newStudent);
    res.status(201).json({
        message:"Student added successfully",
        data:newStudent
    });
});
//PUT:Update student by Id
app.put("/api/students/:id",(req,res)=>{
    const id=Number(req.params.id); 
    if (!Number.isInteger(id)||id<=0){
        return res.status(400).json({message:"Invalid student ID"});
    }
    const student=students.find(s=>s.id===id);
    if(!student){
        return res.status(404).json({message:"Student not found"});
    }
    const {name,age,course}=req.body||{};
    if (typeof name!=="string"||!name.trim()||typeof age!=="number"||age<=0||typeof course!=="string"||!course.trim()){
        return res.status(400).json({message:"Please Provide a valid name,age and course"});
    }
    student.name=name.trim();
    student.age=age;
    student.course=course.trim();
    res.status(200).json({
        message:"Student updated successfully",
        data:student
    });
});
//5.Delete:Delete student by Id
app.delete("/api/students/:id",(req,res)=>{
    const id=Number(req.params.id); 
    if (!Number.isInteger(id)||id<=0){
        return res.status(400).json({message:"Invalid student ID"});
    }
    const index=students.findIndex(s=>s.id===id);
    if(index===-1){
        return res.status(404).json({message:"Student not found"});
    }
    const deletedStudent=students.splice(index,1)[0];
    res.status(200).json({
        message:"Student deleted successfully",
        data:deletedStudent
    });
});
//Hande unknown routes
app.use((req,res)=>{
    res.status(404).json({message:"API Route not found"});
});
 //Error handling middleware
app.use((err,req,res,next)=>{
    console.error(err);
    if(err instanceof SyntaxError&&err.status===400&&"body" in err){
        return res.status(400).json({message:"Invalid JSON format"});
    }
    res.status(500).json({message:"Internal Server Error"});
});
