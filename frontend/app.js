const API = 'http://localhost:3000';

// Load tasks from server when page opens
async function loadTasks() {
    const res = await fetch(`${API}/tasks`);
    const tasks = await res.json();
    document.getElementById('taskList').innerHTML = '';
    tasks.forEach(task => renderTask(task));
}

// Add new task to server
async function addTask() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;

    const res = await fetch(`${API}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
    });

    const task = await res.json();
    renderTask(task);
    input.value = '';
}

// Show one task on screen
function renderTask(task) {
    const li = document.createElement('li');
    li.id = `task-${task.id}`;
    li.innerHTML = `
        <span onclick='this.classList.toggle("done")'>${task.text}</span>
        <button onclick='deleteTask(${task.id})'>Delete</button>
    `;
    document.getElementById('taskList').appendChild(li);
}

// Delete task from server
async function deleteTask(id) {
    await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
    document.getElementById(`task-${id}`).remove();
}

// Run when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    document.getElementById('taskInput')
    .addEventListener('keypress', e => {
        if (e.key === 'Enter') addTask();
    });
});