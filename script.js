
// Select HTML Elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const filterButtons = document.querySelectorAll(".filter-btn");
const currentDate = document.getElementById("currentDate");

// Store tasks
let tasks = [];
let currentFilter = "all";
let nextTaskId = 1;

// Display today's date
currentDate.textContent = new Date().toLocaleDateString(
    "en-US",
    {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }
);

// Add a new task
taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const newTask = {
        id: nextTaskId++,
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    renderTasks();

    taskInput.focus();
});

// Display tasks
function renderTasks() {

    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    // Show empty message
    if (filteredTasks.length === 0) {

        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("div");
        icon.className = "empty-icon";
        icon.textContent = "✦";

        const heading = document.createElement("h3");
        heading.textContent = "No tasks found!";

        const message = document.createElement("p");
        message.textContent = tasks.length === 0
            ? "Add your first task and get started."
            : "There are no tasks in this category.";

        emptyState.append(icon, heading, message);
        taskList.appendChild(emptyState);

    } else {

        filteredTasks.forEach(function(task) {

            const taskItem = document.createElement("div");
            taskItem.className = "task-item";

            if (task.completed) {
                taskItem.classList.add("completed");
            }

            // Checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", "Mark task as completed");

            checkbox.addEventListener("change", function() {
                toggleTask(task.id);
            });

            // Task text
            const taskText = document.createElement("span");
            taskText.className = "task-text";
            taskText.textContent = task.text;

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "Delete";
            deleteButton.setAttribute("aria-label", "Delete task");

            deleteButton.addEventListener("click", function() {
                deleteTask(task.id);
            });

            taskItem.append(checkbox, taskText, deleteButton);

            taskList.appendChild(taskItem);
        });
    }

    updateStatistics();
}

// Mark task as completed or pending
function toggleTask(id) {

    tasks = tasks.map(function(task) {

        if (task.id === id) {
            return {
                ...task,
                completed: !task.completed
            };
        }

        return task;
    });

    renderTasks();
}

// Delete a task
function deleteTask(id) {

    tasks = tasks.filter(function(task) {
        return task.id !== id;
    });

    renderTasks();
}

// Update task counters
function updateStatistics() {

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = tasks.length - completed;

    totalTasks.textContent = tasks.length;
    pendingTasks.textContent = pending;
    completedTasks.textContent = completed;
}

// Filter buttons
filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});

// Initial display
renderTasks();
