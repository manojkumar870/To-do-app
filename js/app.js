const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const emptyState = document.getElementById("emptyState");

const filterButtons =
document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

loadTasks();

/* ---------------------
CREATE TASK
--------------------- */

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){
        addTask();
    }

});

function addTask(){

    const taskText = taskInput.value.trim();

    if(taskText === ""){
        alert("Please enter a task");
        return;
    }

    const task = {

        id: Date.now(),

        title: taskText,

        completed: false,

        createdAt:
        new Date().toLocaleString()

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}

/* ---------------------
READ TASKS
--------------------- */

function renderTasks(){

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if(currentFilter === "active"){
        filteredTasks =
        tasks.filter(task =>
        !task.completed);
    }

    if(currentFilter === "completed"){
        filteredTasks =
        tasks.filter(task =>
        task.completed);
    }

    if(filteredTasks.length === 0){
        emptyState.style.display = "block";
    }
    else{
        emptyState.style.display = "none";
    }

    filteredTasks.forEach(task => {

        const li =
        document.createElement("li");

        li.className =
        `task-item ${
        task.completed ?
        "completed" : ""
        }`;

        li.dataset.id = task.id;

        li.innerHTML = `

        <div class="task-info">

            <span class="task-text">
                ${task.title}
            </span>

            <span class="task-date">
                ${task.createdAt}
            </span>

        </div>

        <div class="actions">

            <button class="complete-btn">

                ${
                task.completed
                ? "Undo"
                : "Done"
                }

            </button>

            <button class="edit-btn">
                Edit
            </button>

            <button class="delete-btn">
                Delete
            </button>

        </div>
        `;

        taskList.appendChild(li);

    });

    updateTaskCount();
}

/* ---------------------
UPDATE TASK
--------------------- */

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){
            task.completed =
            !task.completed;
        }

        return task;

    });

    saveTasks();

    renderTasks();
}

function editTask(id){

    const task =
    tasks.find(
    task => task.id === id
    );

    const updatedText =
    prompt(
    "Edit Task",
    task.title
    );

    if(updatedText === null){
        return;
    }

    if(updatedText.trim() === ""){
        return;
    }

    task.title =
    updatedText.trim();

    saveTasks();

    renderTasks();
}

/* ---------------------
DELETE TASK
--------------------- */

function deleteTask(id){

    tasks =
    tasks.filter(task =>
    task.id !== id
    );

    saveTasks();

    renderTasks();
}

/* ---------------------
EVENT DELEGATION
--------------------- */

taskList.addEventListener("click", function(e){

    const li =
    e.target.closest(".task-item");

    if(!li) return;

    const id =
    Number(li.dataset.id);

    if(
    e.target.classList
    .contains("complete-btn")
    ){
        toggleTask(id);
    }

    if(
    e.target.classList
    .contains("edit-btn")
    ){
        editTask(id);
    }

    if(
    e.target.classList
    .contains("delete-btn")
    ){
        deleteTask(id);
    }

});

/* ---------------------
FILTER TASKS
--------------------- */

filterButtons.forEach(button => {

    button.addEventListener(
    "click",
    function(){

        filterButtons.forEach(btn =>
        btn.classList.remove("active")
        );

        this.classList.add("active");

        currentFilter =
        this.dataset.filter;

        renderTasks();

    });

});

/* ---------------------
LOCAL STORAGE
--------------------- */

function saveTasks(){

    localStorage.setItem(
    "todoTasks",
    JSON.stringify(tasks)
    );

}

function loadTasks(){

    const storedTasks =
    localStorage.getItem(
    "todoTasks"
    );

    if(storedTasks){

        tasks =
        JSON.parse(storedTasks);

    }

    renderTasks();
}

/* ---------------------
TASK COUNT
--------------------- */

function updateTaskCount(){

    taskCount.textContent =
    `Total Tasks: ${tasks.length}`;

}