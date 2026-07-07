let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click",addTask);


function addTask(){
    
    let input = taskInput.value.trim();
   

    if(input === ""){
        alert("Please enter a task")
        return;
    }
    
    let list = document.createElement("li");
    list.innerText = input;
    taskList.append(list);

    taskInput.value = "";

}

taskInput.addEventListener('keyup',(e)=>{
    if(e.key === 'Enter'){
       addTask();
    }
})
