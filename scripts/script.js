const modal = document.getElementById('todoModal');
const taskInput =  document.getElementById('taskInput')


function toggleDarkMode() {
    if (document.documentElement.classList.contains('dark')) {
        document.documentElement.classList.remove('dark');
    } else {
        document.documentElement.classList.add('dark');
    }
}

function toggleModal() {
    modal.classList.toggle('hidden');
    
    if(!modal.classList.contains('hidden')) {
        taskInput.value = '';
    }
}
