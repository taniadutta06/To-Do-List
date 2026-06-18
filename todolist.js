let tasks = [];
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let generateBtn = document.getElementById("generateBtn");
let todoList = document.getElementById("todoList");
let popup = document.getElementById("popup");
let closeBtn = document.getElementById("closeBtn");
addBtn.addEventListener("click", function(){
    let task = taskInput.value.trim();
    if(task === ""){
        alert("Please enter a task!");
        return;
    }
    tasks.push(task);
    taskInput.value = "";
    alert("Task Added Successfully!");
});
generateBtn.addEventListener("click", function(){
    if(tasks.length === 0){
        alert("No tasks added!");
        return;
    }
    todoList.innerHTML = "";
    for(let i = 0; i < tasks.length; i++){
        let li = document.createElement("li");
        li.innerText = tasks[i];
        todoList.appendChild(li);
    }
    popup.style.display = "block";
});
closeBtn.addEventListener("click", function(){
    popup.style.display = "none";
});