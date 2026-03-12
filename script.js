// Simple in-memory list of tasks
let tasks = [];
let taskCounter = 0;

const form = document.getElementById("task-form");
const subjectInput = document.getElementById("subject");
const taskTypeSelect = document.getElementById("taskType");
const deadlineInput = document.getElementById("deadline");
const prioritySelect = document.getElementById("priority");
const tasksBody = document.getElementById("tasks-body");
const emptyState = document.getElementById("empty-state");
const clearTableBtn = document.getElementById("clear-table");

// Handle form submission (Add Task)
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const subject = subjectInput.value.trim();
  const taskType = taskTypeSelect.value;
  const deadline = deadlineInput.value;
  const priority = prioritySelect.value;

  if (!subject || !taskType || !deadline || !priority) {
    return;
  }

  const task = {
    id: ++taskCounter,
    subject,
    taskType,
    deadline,
    priority
  };

  tasks.push(task);
  renderTasks();
  form.reset();

  // Small visual bump on add button
  form.querySelector(".btn.primary").classList.add("pulse-once");
  setTimeout(() => {
    form.querySelector(".btn.primary").classList.remove("pulse-once");
  }, 250);
});

// Clear all tasks
clearTableBtn.addEventListener("click", function () {
  tasks = [];
  renderTasks();
});

// Render tasks into HTML table
function renderTasks() {
  tasksBody.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "block";
    emptyState.textContent = `${tasks.length} task(s) scheduled. Stay on track!`;
  }

  tasks.forEach((task, index) => {
    const row = document.createElement("tr");

    // Index column
    const indexCell = document.createElement("td");
    indexCell.textContent = index + 1;
    row.appendChild(indexCell);

    // Subject
    const subjectCell = document.createElement("td");
    subjectCell.textContent = task.subject;
    row.appendChild(subjectCell);

    // Task Type
    const typeCell = document.createElement("td");
    typeCell.textContent = task.taskType;
    row.appendChild(typeCell);

    // Deadline
    const deadlineCell = document.createElement("td");
    deadlineCell.textContent = formatDate(task.deadline);
    row.appendChild(deadlineCell);

    // Priority
    const priorityCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.classList.add("badge");

    if (task.priority === "High") {
      badge.classList.add("high");
    } else if (task.priority === "Medium") {
      badge.classList.add("medium");
    } else {
      badge.classList.add("low");
    }

    badge.textContent = task.priority;
    priorityCell.appendChild(badge);
    row.appendChild(priorityCell);

    // Action (Delete button)
    const actionCell = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "table-delete-btn";
    deleteBtn.addEventListener("click", () => {
      deleteTask(task.id);
    });
    actionCell.appendChild(deleteBtn);
    row.appendChild(actionCell);

    tasksBody.appendChild(row);
  });
}

// Delete a single task by id
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

// Format the date as a friendlier string (e.g., 2026-03-12 -> 12 Mar 2026)
function formatDate(dateString) {
  const date = new Date(dateString + "T00:00:00");
  if (isNaN(date.getTime())) return dateString;

  const options = { day: "2-digit", month: "short", year: "numeric" };
  return date.toLocaleDateString(undefined, options);
}

// Initial render (shows empty state)
renderTasks();