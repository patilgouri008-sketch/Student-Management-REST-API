const express=require("express");
const path=require("path");

const app=express();
const port=3000;
//middleware
app.use(express.json());
app.use(express.static(path.join(__dirname,"public")));
//Temporarys student data
let students=[];
let nextId=1;

app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","index.html"));
});
//get :return all student 
app.get("/api/students",(req,res)=>{
    
    res.json(students);
});
//get :return one student
app.get("/api/students/:id",(req,res)=>{
    const student=students.find(s=>s.id===Number(req.params.id));
    if(!student){
        return res.status(404).json({message:"Student not found"});

    }
    res.json(student);
});
//post :create new student
app.post("/api/students",(req,res)=>{
    const {name,course}=req.body;

    if(
        typeof name!=="string"||!name.trim()||typeof course!=="string"||!course.trim()
    ){
        return res.status(400).json({message:"Name and course are required"});
    }
    const student={
        id:nextId++,
        name:name.trim(),
        course:course.trim()
    };
    students.push(student);
    res.status(201).json({message:"Student added successfully",student});
});
//put :update student
app.put("/api/students/:id",(req,res)=>{
    const student=students.find(s=>s.id===Number(req.params.id));
    if(!student){
        return res.status(404).json({message:"Student not found"});
    }
    const {name,course}=req.body;
    if(
        typeof name!=="string"||!name.trim()||typeof course!=="string"||!course.trim()
    ){
        return res.status(400).json({message:"Name and course are required"});
    }
    student.name=name.trim();
    student.course=course.trim();
    res.json({message:"Student updated successfully",student});
});
//delete :delete student
app.delete("/api/students/:id",(req,res)=>{
    const id=Number(req.params.id);
    const index=students.findIndex(s=>s.id===id);
    if(index===-1){
        return res.status(404).json({message:"Student not found"});
    }
    students.splice(index,1);
    res.json({message:"Student deleted successfully"});
});
//start server
app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
});