const modal = document.getElementById('todoModal');
const taskInput = document.getElementById('taskInput')

const title = document.getElementById('taskInput');
const desc = document.getElementById('taskDescription');
const priority = document.getElementById('taskPriority');
const date = document.getElementById('taskDate');
const time = document.getElementById('taskTime');
const container = document.getElementById('todoContainer');

let todos = JSON.parse(localStorage.getItem('myTodos')) || [];


function toggleDarkMode() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
}

function toggleModal() {
    modal.classList.toggle('hidden');

    if (!modal.classList.contains('hidden')) {
        taskInput.value = '';
    }
}

function addTask() {

    if (!title.value || !date.value) {
        alert("Please enter at least a Task Name and Date.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title.value,
        desc: desc.value,
        priority: priority.value,
        date: date.value,
        time: time.value,
        completed: false
    };

    todos.push(newTask);
    saveTodo();
    toggleModal();
    renderTodos()
}

function saveTodo() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
}

function renderTodos() {

    container.innerHTML = '';

    todos.forEach(task => {
        const priorityColors = {
            urgent: 'red-600',
            medium: 'yellow-600',
            low: 'green-400'
        };

        const accentColor = priorityColors[task.priority] || 'bg-slate-400';

        const taskHTML = `
            <div
                class="relative overflow-hidden bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex">
                <div class="w-1.5 bg-${accentColor}"></div>

                <div class="flex-1 p-5">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-bold ${task.completed ? 'text-slate-400 line-through decoration-2' : 'text-slate-800 dark:text-white'}">
                                ${task.title}</h3>
                            <p class="text-slate-400 dark:text-slate-500 text-sm mt-1">${task.desc}</p>
                        </div>

                        <div onclick="toggleComplete(${task.id})" >
                        ${task.completed ? '<i class="fa-solid fa-circle-check text-2xl lg:text-3xl text-blue-500 "></i>' : '<i class="fa-regular fa-circle text-green-600 text-2xl lg:text-3xl"></i>'}
                             
                        </div>
                    </div>

                    <div class="my-4 border-t border-slate-100 dark:border-slate-700"></div>

                    <div class="flex justify-between items-center">
                        <span class="text-sm font-medium text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                            ${task.date} <span class="w-1 h-1 bg-slate-300 rounded-full"></span> ${task.time}
                        </span>

                        <div class="flex -space-x-2">
                            <span class="text-sm font-medium text-${accentColor} flex items-center gap-1.5">
                                <span class="w-1 h-1 bg-slate-300 rounded-full"></span> ${task.priority}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += taskHTML;
    });
}

function toggleComplete(id) {
    todos = todos.map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTodo();
    renderTodos()

}

window.addEventListener('DOMContentLoaded', renderTodos);