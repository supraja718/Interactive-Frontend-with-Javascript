const STORAGE_KEY = 'taskflow-lite.tasks';

export const saveTasks = (tasks) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const loadTasks = () => {
  const storedTasks = localStorage.getItem(STORAGE_KEY);
  if (!storedTasks) {
    return [];
  }

  try {
    const parsedTasks = JSON.parse(storedTasks);
    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch (error) {
    console.warn('Unable to parse stored tasks.', error);
    return [];
  }
};
