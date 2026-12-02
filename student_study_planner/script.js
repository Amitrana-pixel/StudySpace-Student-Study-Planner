// StudySpace — interactive study planner
const STORAGE_KEY = "studyspace_tasks_v1";
const NOTES_KEY = "studyspace_notes_v1";

const $ = (selector) => document.querySelector(selector);
const taskList = $("#taskList");
let tasks = loadTasks();
let activeFilter = "all";
let timerSeconds = 25 * 60;
let timerInterval = null;
let isBreak = false;
let isRunning = false;

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
function formatDate(dateString) {
  if (!dateString) return "No due date";
  const date = new Date(`${dateString}T00:00:00`);
  return date.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
function isOverdue(task) {
  return !task.completed && task.dueDate && task.dueDate < localDateString();
}
function localDateString() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
function renderTasks() {
  const filtered = tasks.filter(task =>
    activeFilter === "all" ||
    (activeFilter === "pending" && !task.completed) ||
    (activeFilter === "completed" && task.completed)
  );
  $("#taskTotal").textContent = `${filtered.length} ${filtered.length === 1 ? "task" : "tasks"}`;
  if (!filtered.length) {
    taskList.innerHTML = `<div class="empty-state"><strong>${activeFilter === "completed" ? "No completed tasks yet" : activeFilter === "pending" ? "You're all caught up!" : "Your task list is clear"}</strong>${activeFilter === "completed" ? "Complete a task and it will appear here." : "Add a study task to start planning your day."}</div>`;
  } else {
    taskList.innerHTML = filtered.map(task => `
      <article class="task-item ${task.completed ? "done" : ""}">
        <button class="task-check ${task.completed ? "checked" : ""}" data-action="toggle" data-id="${task.id}" aria-label="${task.completed ? "Mark as pending" : "Mark as completed"}">${task.completed ? "✓" : ""}</button>
        <div class="task-main">
          <div class="task-title">${escapeHTML(task.title)}</div>
          <div class="task-meta"><span class="subject-tag">${escapeHTML(task.subject)}</span><span class="due-date ${isOverdue(task) ? "overdue" : ""}">${isOverdue(task) ? "Overdue · " : "Due · "}${formatDate(task.dueDate)}</span></div>
        </div>
        <button class="delete-task" data-action="delete" data-id="${task.id}" aria-label="Delete task">×</button>
      </article>`).join("");
  }
  updateStats();
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
function updateStats() {
  const completed = tasks.filter(task => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  $("#completedCount").textContent = completed;
  $("#pendingCount").textContent = pending;
  $("#progressPercent").textContent = progress;
  $("#progressFill").style.width = `${progress}%`;
}
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => toast.classList.remove("show"), 2300);
}

$("#openTaskForm").addEventListener("click", () => {
  $("#taskForm").classList.toggle("hidden");
  if (!$("#taskForm").classList.contains("hidden")) $("#taskTitle").focus();
});
$("#cancelTask").addEventListener("click", () => {
  $("#taskForm").reset();
  $("#taskForm").classList.add("hidden");
});
$("#taskForm").addEventListener("submit", event => {
  event.preventDefault();
  const title = $("#taskTitle").value.trim();
  if (!title) return;
  tasks.unshift({
    id: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now())),
    title,
    subject: $("#taskSubject").value,
    dueDate: $("#taskDate").value,
    completed: false
  });
  saveTasks();
  renderTasks();
  $("#taskForm").reset();
  $("#taskForm").classList.add("hidden");
  showToast("Study task added successfully");
});
taskList.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const id = button.dataset.id;
  if (button.dataset.action === "toggle") {
    tasks = tasks.map(task => task.id === id ? {...task, completed: !task.completed} : task);
    showToast("Task status updated");
  } else {
    tasks = tasks.filter(task => task.id !== id);
    showToast("Task deleted");
  }
  saveTasks();
  renderTasks();
});
document.querySelectorAll(".filter-tab").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter-tab").forEach(tab => tab.classList.toggle("active", tab === button));
    renderTasks();
  });
});
$("#clearCompletedBtn").addEventListener("click", () => {
  const before = tasks.length;
  tasks = tasks.filter(task => !task.completed);
  saveTasks();
  renderTasks();
  showToast(before === tasks.length ? "There are no completed tasks to clear" : "Completed tasks cleared");
});

// Quick notes are stored locally in this browser.
const notes = $("#quickNotes");
notes.value = localStorage.getItem(NOTES_KEY) || "";
let noteSaveTimeout;
notes.addEventListener("input", () => {
  $("#notesStatus").textContent = "Saving...";
  clearTimeout(noteSaveTimeout);
  noteSaveTimeout = setTimeout(() => {
    localStorage.setItem(NOTES_KEY, notes.value);
    $("#notesStatus").textContent = "Saved automatically";
  }, 350);
});

// Pomodoro timer: 25-minute focus and 5-minute break.
function updateTimerDisplay() {
  const minutes = Math.floor(timerSeconds / 60).toString().padStart(2, "0");
  const seconds = (timerSeconds % 60).toString().padStart(2, "0");
  $("#timerDisplay").textContent = `${minutes}:${seconds}`;
  $("#timerMode").textContent = isBreak ? "BREAK TIME" : "FOCUS TIME";
  $("#timerHint").textContent = isRunning ? "Stay in the zone" : "Ready when you are";
  $("#timerStart").textContent = isRunning ? "Pause session" : "Start focus";
  const total = isBreak ? 5 * 60 : 25 * 60;
  const progress = 1 - timerSeconds / total;
  $("#timerRing").style.background = `conic-gradient(var(--purple) ${progress * 360}deg, #30334a 0deg)`;
}
function finishTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  isBreak = !isBreak;
  timerSeconds = isBreak ? 5 * 60 : 25 * 60;
  updateTimerDisplay();
  showToast(isBreak ? "Focus session complete! Take a 5-minute break." : "Break complete! Ready for another focus session?");
}
$("#timerStart").addEventListener("click", () => {
  if (isRunning) {
    clearInterval(timerInterval);
    timerInterval = null;
    isRunning = false;
  } else {
    isRunning = true;
    timerInterval = setInterval(() => {
      timerSeconds--;
      if (timerSeconds <= 0) finishTimer();
      else updateTimerDisplay();
    }, 1000);
  }
  updateTimerDisplay();
});
$("#timerReset").addEventListener("click", () => {
  clearInterval(timerInterval);
  timerInterval = null;
  isRunning = false;
  isBreak = false;
  timerSeconds = 25 * 60;
  updateTimerDisplay();
  showToast("Focus timer reset");
});

// Display today's date in the browser's local language and timezone.
const now = new Date();
$("#todayLabel").textContent = now.toLocaleDateString(undefined, {weekday:"short", month:"short", day:"numeric"});
$("#fullDate").textContent = now.toLocaleDateString(undefined, {weekday:"long", month:"long", day:"numeric", year:"numeric"});
$("#taskDate").min = localDateString();
renderTasks();
updateTimerDisplay();
