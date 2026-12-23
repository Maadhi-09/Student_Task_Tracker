
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");


// Load all tasks from Python backend
async function loadTasks() {
    try {
        const response = await fetch("/api/tasks");
        const tasks = await response.json();

        displayTasks(tasks);
        updateSummary(tasks);

    } catch (error) {
        console.error("Error loading tasks:", error);
    }
}


// Display tasks on webpage
function displayTasks(tasks) {
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.className = task.completed ? "completed" : "";

        const taskName = document.createElement("span");
        taskName.textContent = task.task;

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Complete";
        completeBtn.onclick = () => completeTask(task.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.onclick = () => deleteTask(task.id);

        li.appendChild(taskName);
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}


// Add new task
async function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    try {
        const response = await fetch("/api/tasks", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                task: taskName
            })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        taskInput.value = "";
        loadTasks();

    } catch (error) {
        alert(error.message);
    }
}


// Complete or undo a task
async function completeTask(id) {
    await fetch(`/api/tasks/${id}`, {
        method: "PATCH"
    });

    loadTasks();
}


// Delete a task
async function deleteTask(id) {
    const confirmDelete = confirm("Do you want to delete this task?");

    if (!confirmDelete) {
        return;
    }

    await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
    });

    loadTasks();
}


// Update task summary
function updateSummary(tasks) {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;
}


// Add button click event
addTaskBtn.addEventListener("click", addTask);


// Press Enter to add task
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});


// Load tasks when page opens
loadTasks();
