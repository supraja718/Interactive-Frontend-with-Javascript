import { loadTasks, saveTasks } from './modules/storage.js';
import { validateTaskInput } from './modules/validation.js';
import { renderTaskList, updateStats } from './modules/render.js';

let tasks = loadTasks();
let currentFilter = 'all';

const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const validationMessage = document.getElementById('validation-message');
const taskList = document.getElementById('task-list');
const totalCount = document.getElementById('total-count');
const activeCount = document.getElementById('active-count');
const completedCount = document.getElementById('completed-count');
const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
const clearCompletedButton = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');

const createTask = (text) => ({
  id: Date.now(),
  text: text.trim(),
  completed: false,
  createdAt: new Date().toISOString(),
});

const getVisibleTasks = () => {
  switch (currentFilter) {
    case 'active':
      return tasks.filter((task) => !task.completed);
    case 'completed':
      return tasks.filter((task) => task.completed);
    default:
      return tasks;
  }
};

const render = () => {
  const visibleTasks = getVisibleTasks();
  renderTaskList(taskList, visibleTasks);
  updateStats(taskList, tasks, totalCount, activeCount, completedCount);
};

const showMessage = (message, type = '') => {
  validationMessage.textContent = message;
  validationMessage.className = `validation-message ${type}`.trim();
};

const persistAndRender = () => {
  saveTasks(tasks);
  render();
};

taskForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const result = validateTaskInput(taskInput.value);
  if (!result.valid) {
    showMessage(result.message, 'error');
    taskInput.focus();
    return;
  }

  tasks.unshift(createTask(taskInput.value));
  persistAndRender();
  taskInput.value = '';
  taskInput.focus();
  showMessage(result.message, 'success');
});

taskList.addEventListener('click', (event) => {
  const taskElement = event.target.closest('.task-item');
  if (!taskElement) {
    return;
  }

  const taskId = Number(taskElement.dataset.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex === -1) {
    return;
  }

  if (event.target.classList.contains('delete-btn')) {
    tasks.splice(taskIndex, 1);
    persistAndRender();
    return;
  }
});

taskList.addEventListener('change', (event) => {
  const taskElement = event.target.closest('.task-item');
  if (!taskElement) {
    return;
  }

  const taskId = Number(taskElement.dataset.id);
  const taskIndex = tasks.findIndex((task) => task.id === taskId);
  if (taskIndex === -1) {
    return;
  }

  if (event.target.classList.contains('task-checkbox')) {
    tasks[taskIndex].completed = event.target.checked;
    persistAndRender();
  }
});

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    currentFilter = button.dataset.filter;
    render();
  });
});

clearCompletedButton.addEventListener('click', () => {
  tasks = tasks.filter((task) => !task.completed);
  persistAndRender();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('theme-dark');
  themeToggle.textContent = document.body.classList.contains('theme-dark') ? '☀️' : '🌙';
});

render();
