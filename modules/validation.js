export const validateTaskInput = (value) => {
  const normalized = value.trim();

  if (!normalized) {
    return { valid: false, message: 'Please enter a task before adding it.' };
  }

  if (normalized.length > 120) {
    return { valid: false, message: 'Tasks must be 120 characters or fewer.' };
  }

  return { valid: true, message: 'Task added successfully.' };
};
