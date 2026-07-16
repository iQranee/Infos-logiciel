// Sélecteurs
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const clearBtn = document.getElementById('clearBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const totalTasksSpan = document.getElementById('totalTasks');
const completedTasksSpan = document.getElementById('completedTasks');

// Clé pour le local storage
const STORAGE_KEY = 'todoList';

// Charger les tâches au démarrage
let tasks = [];

function loadTasks() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        tasks = JSON.parse(saved);
    }
    renderTasks();
    updateStats();
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Veuillez entrer une tâche!');
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleDateString('fr-FR')
    };

    tasks.push(newTask);
    saveTasks();
    taskInput.value = '';
    renderTasks();
    updateStats();
    taskInput.focus();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    updateStats();
}

function toggleTask(id) {
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
        updateStats();
    }
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    renderTasks();
    updateStats();
}

function deleteAll() {
    if (tasks.length === 0) {
        alert('La liste est déjà vide!');
        return;
    }
    
    if (confirm('Êtes-vous sûr de vouloir supprimer TOUTES les tâches ?')) {
        tasks = [];
        saveTasks();
        renderTasks();
        updateStats();
    }
}

function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-message">Aucune tâche. Commencez à en ajouter une! 🎯</div>';
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input 
                type="checkbox" 
                class="checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id})"
            >
            <div>
                <span class="task-text">${escapeHtml(task.text)}</span>
                <small style="color: #ccc; margin-left: 10px;">${task.createdAt}</small>
            </div>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Supprimer</button>
        `;
        taskList.appendChild(li);
    });
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    totalTasksSpan.textContent = total;
    completedTasksSpan.textContent = completed;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event listeners
addBtn.addEventListener('click', addTask);
deleteAllBtn.addEventListener('click', deleteAll);
clearBtn.addEventListener('click', clearCompleted);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Charger les tâches au démarrage
loadTasks();