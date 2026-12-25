let taskinput=document.getElementById("taskInput");
let btn=document.getElementById("addTaskBtn");
let tasklist=document.getElementById("taskList");
btn.addEventListener("click",function(){
    if(taskinput.value.trim()===""){
        document.getElementById("msg").textContent="please enter a task";
        return;
    }
    let task=document.createElement("li");
    task.textContent=taskinput.value;
    tasklist.append(task);
});