let taskinput=document.getElementById("taskInput");
let btn=document.getElementById("addTaskBtn");
let tasklist=document.getElementById("taskList");
btn.addEventListener("click",function(){
    if(taskinput.value.trim()===""){
        document.getElementById("msg").textContent="please enter a task";
        return;
    }
    document.getElementById("msg").textContent="";
    let task=document.createElement("li");
    let delbtn=document.createElement("button");
    delbtn.textContent="Delete";
    delbtn.addEventListener("click",function(){
        event.stopPropagation();
        task.remove();
    })
    task.textContent=taskinput.value.trim();
    task.append(delbtn);
    tasklist.append(task);
    task.addEventListener("click",function(){
        task.classList.toggle("completed");
    })
    taskinput.value="";
});