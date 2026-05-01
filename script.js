let tasks = [];

function addTask() {
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    if (taskText == "") {
        alert("Please enter a task");
        return;
    }
   
    tasks.push(taskText);
    taskInput.value = "";
    showTasks();
}

function showTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML += 
        "<li>" +
        tasks[i] +
        " <button onclick='completeTask(this)'>Complete</button>" +
        " <button onclick='deleteTask(" + i + ")'>Delete</button>" +
        "</li>";
    }
}

function deleteTask(index) {
    tasks.splice(index, 1);
    showTasks();
}

function completeTask(button) {
    button.parentElement.style.textDecoration = "line-through";
}