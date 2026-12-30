const form=document.getElementById("studentForm");
const nameInput=document.getElementById("name");
const courseInput=document.getElementById("course");
const studentList= document.getElementById("studentList");
const message=document.getElementById("message");
const saveButton=document.getElementById("saveButton");
const cancelButton=document.getElementById("cancelButton");
let editingId=null;


async function request(url,options={}){
    const response=await fetch(url,options);
    const data=await response.json();
    if(!response.ok){
        throw new Error(data.message||"Request failed");
    }
    return data;
};
function showMessage(text,isError=false){
    message.textContent=text;
    message.style.color=isError?"red":"green";
}
function resetForm(){
    form.reset();
    editingId=null;
    saveButton.textContent="Add Student";
    cancelButton.hidden=true;
};
async function loadStudents(){
    try{
        const students=await request("/api/students");
        studentList.replaceChildren();
        if(students.length===0){
            const li=document.createElement("li");
            li.textContent="No students found";
            studentList.appendChild(li);
            return;
        }
        students.forEach(student=>{
            const li=document.createElement("li");
            const details=document.createElement("span");
            details.textContent=`${student.name} (${student.course})`;  
            const editButton=document.createElement("button");
            editButton.textContent="Edit";
            editButton.addEventListener("click",()=>{
                nameInput.value=student.name;
                courseInput.value=student.course;
                editingId=student.id;
                saveButton.textContent="Update Student";
                cancelButton.hidden=false;
                showMessage("Editing student record");
            });
            const deleteButton=document.createElement("button");
            deleteButton.textContent="Delete";
            deleteButton.className="delete-button";

            deleteButton.addEventListener("click",async()=>{
            if(!confirm(`Delete ${student.name}?`)) return;

            try{
                const result=await request(
                    `/api/students/${student.id}`,
                    {method:"DELETE"}
                );

                showMessage(result.message);
                await loadStudents();

            }catch(error){
                showMessage(error.message,true);
            }
        });
            li.appendChild(details);
            li.appendChild(editButton);
            li.appendChild(deleteButton);
            studentList.appendChild(li);
        });
    }catch(error){
        showMessage("Error loading students",true);
    }
}
form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    const name=nameInput.value.trim();
    const course=courseInput.value.trim();
    if(!name||!course){
        showMessage("Name and course are required",true);
        return;
    }
    const isEditing=editingId!==null;
    const url=isEditing?`/api/students/${editingId}`:"/api/students";
    try{
        const result=await request(url,{
            method:isEditing?"PUT":"POST",
            headers:{"Content-Type":"application/json"},
            body:JSON.stringify({name,course})
        });
        showMessage(result.message);
        await loadStudents();
        resetForm();
    }catch(error){
        showMessage(error.message,true);
    }
});
cancelButton.addEventListener("click",resetForm);
    document.addEventListener("DOMContentLoaded",loadStudents);
    loadStudents();
