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


}