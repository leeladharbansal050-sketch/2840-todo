const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
let todos = [];

function loadTodos() {
    const savedData = localStorage.getItem('todos');
    if (savedData) {
        todos = JSON.parse(savedData);
    }
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const text = taskInput.value.trim();
    if (text === '') {
        alert('Please enter a task!');
        return;
    }
    const newTodo = {
        text: text,
        completed: false
    };
    todos.push(newTodo);
    taskInput.value = '';
    saveTodos();
    renderTodo();
};

function renderTodo() {
    taskList.innerHTML = '';
    for (let i = 0; i < todos.length; i++) {
        const itemElement = createTodoItem(todos[i], i);
        taskList.appendChild(itemElement);
    }
}

function createTodoItem(todo, index) {
    const li = document.createElement('li');
    li.className = 'task-item';
    if (todo.completed) {
        li.classList.add('completed');
    }
    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleComplete(${index})">
            <span class="task-text">${todo.text}</span>
        </div>
        <div class="buttons-group">
            <button class="edit-btn" onclick="editTodo(${index})">Edit</button>
            <button class="delete-btn" onclick="deleteTodo(${index})">Delete</button>
        </div>
    `;
    return li;
}

function toggleComplete(index) {
    todos[index].completed = !todos[index].completed;
    saveTodos();
    renderTodo();
}

function editTodo(index) {
    const currentText = todos[index].text;
    const newText = prompt('Edit your task:', currentText);
    if (newText !== null && newText.trim() !== '') {
        todos[index].text = newText.trim();
        saveTodos();
        renderTodo();
    }
}

function deleteTodo(index) {
    todos.splice(index, 1);
    saveTodos();
    renderTodo();
}

addBtn.addEventListener('click', addTodo);
taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        addTodo();
    }
});

window.onload = function () {
    loadTodos();
    renderTodo();
};
