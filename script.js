function setTheme(theme) {
  document.body.classList.remove("light", "dark", "neon");
  document.querySelectorAll(".theme-toggle button").forEach(btn => btn.classList.remove("active"));

  // Add fade effect
  document.body.classList.add("fade-theme");

  setTimeout(() => {
    document.body.classList.add(theme);
    document.body.classList.remove("fade-theme");

    // Highlight active theme button
    document.getElementById(theme + "Btn").classList.add("active");

    // Save selected theme in localStorage
    localStorage.setItem("theme", theme);
  }, 200);
}

// Load saved theme
window.onload = function () {
  const savedTheme = localStorage.getItem("theme") || "light"; // default = light
  setTheme(savedTheme);
};

/* ========= To-Do List Core Functions ========= */
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dueDate = document.getElementById("dueDate");
  const taskList = document.getElementById("taskList");
  const taskCounter = document.getElementById("taskCounter");

  if (taskInput.value.trim() === "") return;

  const li = document.createElement("li");
  const taskText = document.createElement("span");
  taskText.textContent = taskInput.value;

  const dateSpan = document.createElement("span");
  dateSpan.classList.add("due-date");
  if (dueDate.value) {
    const today = new Date().toISOString().split("T")[0];
    if (dueDate.value < today) dateSpan.classList.add("overdue");
    else if (dueDate.value === today) dateSpan.classList.add("upcoming");
    dateSpan.textContent = "Due: " + dueDate.value;
  }

  const btns = document.createElement("div");
  btns.classList.add("btns");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✓";
  completeBtn.classList.add("btn-complete");
  completeBtn.onclick = () => li.classList.toggle("completed");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("btn-delete");
  deleteBtn.onclick = () => { li.remove(); updateCounter(); };

  btns.appendChild(completeBtn);
  btns.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(dateSpan);
  li.appendChild(btns);

  taskList.appendChild(li);

  taskInput.value = "";
  dueDate.value = "";
  updateCounter();
}

function updateCounter() {
  const taskCounter = document.getElementById("taskCounter");
  const count = document.querySelectorAll("#taskList li").length;
  taskCounter.textContent = count + (count === 1 ? " task" : " tasks");
}

function clearTasks() {
  document.getElementById("taskList").innerHTML = "";
  updateCounter();
}

function searchTasks() {
  const filter = document.getElementById("searchInput").value.toLowerCase();
  const tasks = document.querySelectorAll("#taskList li");
  tasks.forEach(task => {
    task.style.display = task.textContent.toLowerCase().includes(filter) ? "" : "none";
  });
}

function filterTasks(type) {
  const tasks = document.querySelectorAll("#taskList li");
  document.querySelectorAll(".filters button").forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  tasks.forEach(task => {
    if (type === "all") task.style.display = "";
    else if (type === "completed") task.style.display = task.classList.contains("completed") ? "" : "none";
    else if (type === "pending") task.style.display = task.classList.contains("completed") ? "none" : "";
  });
}
