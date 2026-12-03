const API_URL = "http://localhost:5000/api/tasks";

// Load tasks when the webpage opens
document.addEventListener("DOMContentLoaded", fetchTasks);

// GET all tasks
async function fetchTasks() {
    try {
        const response = await fetch(API_URL);
        const tasks = await response.json();

        displayTasks(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
    }
}

// Display tasks on webpage
function displayTasks(tasks) {
    const taskList = document.getElementById("taskList");

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = '<p class="empty-message">No tasks available.</p>';
        return;
    }

    tasks.forEach(task => {
        const taskCard = document.createElement("div");
        taskCard.className = "task-card";

        taskCard.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || "No description"}</p>

            <div class="task-actions">
                <select class="status-select" onchange="updateTaskStatus(${task.id}, this.value)">
                    <option value="Pending" ${task.status === "Pending" ? "selected" : ""}>Pending</option>
                    <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
                    <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>Completed</option>
                </select>

                <button class="delete-btn" onclick="deleteTask(${task.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(taskCard);
    });
}

// POST - Create task
async function addTask() {
    const title = document.getElementById("taskTitle").value;
    const description = document.getElementById("taskDescription").value;

    if (!title.trim()) {
        alert("Task title is required!");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title,
                description: description
            })
        });

        if (!response.ok) {
            throw new Error("Failed to create task");
        }

        document.getElementById("taskTitle").value = "";
        document.getElementById("taskDescription").value = "";

        fetchTasks();
    } catch (error) {
        console.error("Error creating task:", error);
        alert("Could not create task");
    }
}

// PUT - Update task status
async function updateTaskStatus(id, status) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                status: status
            })
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        fetchTasks();
    } catch (error) {
        console.error("Error updating task:", error);
    }
}

// DELETE - Delete task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        fetchTasks();
    } catch (error) {
        console.error("Error deleting task:", error);
    }
}