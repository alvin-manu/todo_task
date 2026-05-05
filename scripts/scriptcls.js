class todoApp {
    constructor() {
        this.modal = document.getElementById('todoModal');
        this.title = document.getElementById('taskInput');
        this.desc = document.getElementById('taskDescription');
        this.priority = document.getElementById('taskPriority');
        this.date = document.getElementById('taskDate');
        this.time = document.getElementById('taskTime');
        this.container = document.getElementById('todoContainer');

        this.todos = JSON.parse(localStorage.getItem('myTodos')) || [];
        this.isEditing = false;
        this.editId = null;

    }


    toggleModal() {
        this.modal.classList.toggle('hidden');
        if (!this.modal.classList.contains('hidden')) {
            this.title.value = '';
            this.desc.value = "";
            this.date.value = "";
            this.time.value = "";
        }
    }

    saveTodo() {
        localStorage.setItem('myTodos', JSON.stringify(this.todos));
    }

    addTask() {

        if (!this.title.value || !this.date.value || !this.time.value || !this.desc.value) {
            alert("Please enter at least a Task Name and Date.");
            return;
        }

        const newTask = {
            id: Date.now(),
            title: this.title.value,
            desc: this.desc.value,
            priority: this.priority.value,
            date: this.date.value,
            time: this.time.value,
            completed: false
        };

        this.todos.push(newTask);

        this.saveTodo();
        this.toggleModal();
        // renderTodos()
    }

}

const app = new todoApp()