class todoTask {
    constructor(todo, desc, priority, date, time, id = Date.now(), completed = false) {
        this.id = id;
        this.todo = todo;
        this.desc = desc;
        this.priority = priority;
        this.date = date;
        this.time = time;
        this.completed = false;
    }
}

class todoApp {
    constructor() {
        this.modal = document.getElementById('todoModal');
        this.todo = document.getElementById('taskInput');
        this.desc = document.getElementById('taskDescription');
        this.priority = document.getElementById('taskPriority');
        this.date = document.getElementById('taskDate');
        this.time = document.getElementById('taskTime');
        this.container = document.getElementById('todoContainer');
        this.saveBtn = document.getElementById('save-btn');

        this.todos = [];
        this.isEditing = false;
        this.editId = null;

        this.filterSelect = document.getElementById('todoFilter');
        this.saveBtn = document.getElementById('save-btn')
        this.savingSpinner = document.getElementById('saving-spinner')

    }

    init() {
        this.todos = JSON.parse(sessionStorage.getItem('myTodos')) || [];

        if (this.todos.length === 0) {
            this.getTodos()
        } else {
            this.renderTodos()
        }

    }

    toggleDarkMode() {
        if (document.documentElement.classList.contains('dark')) {
            document.documentElement.classList.remove('dark');
        } else {
            document.documentElement.classList.add('dark');
        }
    }


    toggleModal() {
        document.getElementById('modalHeader').innerText = "Create New Task";
        this.modal.classList.toggle('hidden');
        if (!this.modal.classList.contains('hidden')) {
            this.todo.value = '';
            this.desc.value = "";
            this.date.value = "";
            this.time.value = "";
        }
    }

    saveTodo() {
        sessionStorage.setItem('myTodos', JSON.stringify(this.todos));
    }

    async addTask() {

        if (!this.todo.value || !this.date.value || !this.time.value) {
            alert("Please enter at least a Task Name and Date.");
            return;
        }

        this.saveBtn.innerText = "Saving...";
        this.savingSpinner.classList.toggle("hidden")

        if (this.isEditing) {

            this.todos = this.todos.map(task =>
                task.id === this.editId
                    ? { ...task, todo: this.todo.value, desc: this.desc.value, priority: this.priority.value, date: this.date.value, time: this.time.value }
                    : task
            );

            this.toggleModal();
            this.isEditing = false;
            this.editId = null;
        } else {

            try {
                const data = await fetch('https://dummyjson.com/todos/add', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        todo: this.todo.value,
                        completed: false,
                        userId: 5,
                    })
                })
                const res = await data.json()
                console.log(res)
                this.toggleModal();

                if (res.ok) {
                    alert("Todo Task Added Successfully")
                }

                this.createTodo(this.todo.value, this.desc.value, this.priority.value, this.date.value, this.time.value)

            } catch (error) {
                console.log(error)
            }
        }

        this.saveBtn.innerText = "Save Task";
        this.savingSpinner.classList.toggle("hidden")

        this.saveTodo();
        this.filterTodoItems()
    }

    createTodo(todo, desc, priority, date, time) {
        const newTodo = new todoTask(todo, desc, priority, date, time);
        this.todos.push(newTodo);
    }

    filterTodoItems() {

        const filterValue = this.filterSelect.value;
        const today = new Date().toISOString().split('T')[0];
        let filteredList = this.todos;

        switch (filterValue) {
            case 'completed':
                filteredList = this.todos.filter(t => t.completed);
                break;
            case 'pending':
                filteredList = this.todos.filter(t => t.completed === false);
                break;
            case 'urgent':
            case 'medium':
            case 'low':
                filteredList = this.todos.filter(t => t.priority === filterValue);
                break;
            case 'today':
                filteredList = this.todos.filter(t => t.date === today);
                break;
            default:
                filteredList = this.todos;
        }
        this.renderTodos(filteredList);
    }

    renderTodos(listToRender = this.todos) {
        this.container.innerHTML = '';
        if (listToRender.length === 0) {
            this.container.innerHTML = `<p class ="text-red-600 text-center text-md">Currently no Todos to do</p>`;
            return
        }

        const sortedList = [...listToRender].sort((a, b) => a.completed - b.completed);

        sortedList.forEach(task => {
            const priorityColors = {
                urgent: 'red-600',
                medium: 'yellow-600',
                low: 'green-400'
            };

            const accentColor = priorityColors[task.priority] || 'slate-400';

            const taskHTML = `
            <div
                class="relative overflow-hidden animate-task bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex hover:shadow-md dark:hover:shadow-slate-600">
                <div class="w-1.5 bg-${accentColor}"></div>

                <div class="flex-1 p-5">
                    <div class="flex justify-between items-start">
                        <div>
                            <h3 class="text-lg font-bold ${task.completed ? 'text-slate-400 line-through decoration-2' : 'text-slate-800 dark:text-white'}">
                                ${task.todo}</h3>
                            <p class="text-slate-600 dark:text-slate-300 text-sm mt-1">${task.desc ? task.desc : ""}</p>
                        </div>

                        <div onclick="app.toggleComplete(${task.id})" id ="cursor-pointer-${task.id}" class="cursor-pointer" >
                        ${task.completed ? '<i class="fa-solid fa-circle-check text-2xl lg:text-3xl text-blue-500"></i>' : '<i class="fa-regular fa-circle text-green-600 text-2xl lg:text-3xl"></i>'}      
                        </div>

                    </div>

                    <div class="my-4 border-t border-slate-100 dark:border-slate-700"></div>

                    <div class="flex justify-between items-center">
                        <span class="text-sm font-medium text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                            ${task.date} <span class="w-1 h-1 bg-slate-300 rounded-full"></span> ${task.time}
                        </span>

                        <div class="flex -space-x-2">
                        <div class="flex -space-x-2 me-4">
                         <button onclick="app.editTodos(${task.id})" class="text-slate-400 dark:text-slate-300 hover:text-red-500 transition-colors me-4">
                                <i class="fa-solid fa-pencil"></i>
                            </button>

                        <button onclick="app.deleteTask(${task.id})" class="text-slate-400 dark:text-slate-300 hover:text-red-500 transition-colors me-4">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                         

                            </div>
                            <span class="text-sm font-medium text-${accentColor} flex items-center gap-1.5">
                                <span class="w-1 h-1 bg-slate-300 rounded-full"></span> ${task.priority}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
            this.container.innerHTML += taskHTML;
        });
    }

    async deleteTask(id) {

        if (confirm("Delete this task?")) {

            try {
                const res = await fetch(`https://dummyjson.com/todos/${id}`, {
                    method: 'DELETE',
                })
                const data = await res.json()
                console.log(data)
            } catch (error) {
                console.log(error)
            }

            this.todos = this.todos.filter(task => task.id !== id);
            this.saveTodo();
            this.filterTodoItems()
        }
    }

    editTodos(id) {
        document.getElementById('modalHeader').innerText = "Edit Task";

        this.isEditing = true;
        this.editId = id;

        const task = this.todos.find(item => item.id === id)

        this.todo.value = task.todo
        this.desc.value = task.desc ? task.desc : ""
        this.priority.value = task.priority
        this.time.value = task.time
        this.date.value = task.date

        this.modal.classList.toggle('hidden');
    }

    async toggleComplete(id) {

        const cursorPointer = document.getElementById(`cursor-pointer-${id}`)

        cursorPointer.innerHTML = '<i class="fa-solid fa-spinner fa-spin text-2xl lg:text-3xl"></i>'

        try {
            const todoItem = this.todos.find(task => task.id === id)

            const data = await fetch(`https://dummyjson.com/todos/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    completed: !todoItem.completed,
                })
            })
            const res = await data.json()
            console.log(res)

        } catch (error) {
            console.log(error)
        }

        this.todos = this.todos.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        this.saveTodo();
        this.filterTodoItems();

    }

    getRandomDateNext5Days() {
        const now = new Date();
        const fiveDaysInMs = 5 * 24 * 60 * 60 * 1000;
        const randomDateTime = new Date(now.getTime() + Math.random() * fiveDaysInMs);

        const isoString = randomDateTime.toISOString();

        const datePart = isoString.split('T')[0];
        const timePart = isoString.split('T')[1].slice(0, 5);

        return {
            date: datePart,
            time: timePart
        };
    }

    async getTodos() {
        try {
            const data = await fetch('https://dummyjson.com/todos')
            const res = await data.json()
            const todolist = res.todos

            this.todos = todolist.map(todo => {
                const result = this.getRandomDateNext5Days();
                const priorities = ["low", "medium", "urgent"];
                const randomPriority = priorities[Math.floor(Math.random() * priorities.length)];

                return {
                    ...todo,
                    time: result.time,
                    date: result.date,
                    priority: randomPriority
                }
            })

            this.renderTodos()

        } catch (error) {
            console.log(error)
        }
    }

}

const app = new todoApp()
app.init()