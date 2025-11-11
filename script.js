// Get elements from HTML
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// Array to store all tasks
let tasks = [];
let taskId = 1;

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();
    
    // Check if input is empty
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    // Create new task object
    const newTask = {
        id: taskId++,
        text: taskText,
        completed: false
    };
    
    // Add task to array
    tasks.push(newTask);
    
    // Clear input field
    taskInput.value = '';
    
    // Update the display
    displayTasks();
    updateCounter();
}

// Function to delete a task
function deleteTask(id) {
    // Remove task from array
    tasks = tasks.filter(task => task.id !== id);
    
    // Update the display
    displayTasks();
    updateCounter();
}

// Function to toggle task completion
function toggleTask(id) {
    // Find the task and toggle its completed status
    const task = tasks.find(task => task.id === id);
    if (task) {
        task.completed = !task.completed;
        displayTasks();
        updateCounter();
    }
}

// Function to display all tasks
function displayTasks() {
    // Clear the task list
    taskList.innerHTML = '';
    
    // Check if there are no tasks
    if (tasks.length === 0) {
        taskList.innerHTML = '<li class="empty-message">No tasks yet. Add one above!</li>';
        return;
    }
    
    // Loop through tasks and create HTML for each
    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = 'task-item';
        
        // Add completed class if task is done
        if (task.completed) {
            taskItem.classList.add('completed');
        }
        
        // Create task HTML
        taskItem.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} 
                   onchange="toggleTask(${task.id})">
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        
        // Add task to the list
        taskList.appendChild(taskItem);
    });
}

// Function to update task counter
function updateCounter() {
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(task => task.completed).length;
    const remainingTasks = totalTasks - completedTasks;
    
    if (totalTasks === 0) {
        taskCount.textContent = '0 tasks';
    } else {
        taskCount.textContent = `${totalTasks} total, ${remainingTasks} remaining`;
    }
}

// Event listeners
addBtn.addEventListener('click', addTask);

// Add task when Enter key is pressed
taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initialize the app
function init() {
    displayTasks();
    updateCounter();
    taskInput.focus(); // Focus on input field when page loads
}

// Start the app when page is loaded
document.addEventListener('DOMContentLoaded', init);