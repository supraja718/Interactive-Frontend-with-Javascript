const escapeHTML = (value) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const renderTaskList = (taskListElement, tasks) => {
  taskListElement.innerHTML = '';

  if (tasks.length === 0) {
    const emptyState = document.createElement('li');
    emptyState.className = 'empty-state';
    emptyState.innerHTML = '<strong>No tasks yet.</strong><div>Add your first task to get started.</div>';
    taskListElement.appendChild(emptyState);
    return;
  }

  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    const taskItem = document.createElement('li');
    taskItem.className = `task-item${task.completed ? ' completed' : ''}`;
    taskItem.dataset.id = task.id;
    taskItem.innerHTML = `
      <div class="task-main">
        <input class="task-checkbox" type="checkbox" ${task.completed ? 'checked' : ''} aria-label="Mark ${escapeHTML(task.text)} as ${task.completed ? 'active' : 'complete'}" />
        <span class="task-text">${escapeHTML(task.text)}</span>
      </div>
      <button class="delete-btn" type="button" aria-label="Delete ${escapeHTML(task.text)}">🗑</button>
    `;
    fragment.appendChild(taskItem);
  });

  taskListElement.appendChild(fragment);
};

export const updateStats = (taskListElement, tasks, totalEl, activeEl, completedEl) => {
  totalEl.textContent = tasks.length;
  activeEl.textContent = tasks.filter((task) => !task.completed).length;
  completedEl.textContent = tasks.filter((task) => task.completed).length;
};
