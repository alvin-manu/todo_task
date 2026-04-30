const modal = document.getElementById('todoModal');
const taskInput = document.getElementById('taskInput')

const title = document.getElementById('taskInput');
const desc = document.getElementById('taskDescription');
const priority = document.getElementById('taskPriority');
const date = document.getElementById('taskDate');
const time = document.getElementById('taskTime');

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
        title:title.value,
        desc:desc.value,
        priority:priority.value,
        date:date.value,
        time:time.value,
        completed: false
    };

    todos.push(newTask);
    saveTodo();
    toggleModal();
}

function saveTodo() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
}