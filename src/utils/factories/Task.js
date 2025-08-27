export const Task = (title, dueDate = null, priority = "Medium", completed = false) => {
  const id = `task-${Date.now()}`;

  // Methods
  const toggleComplete = () => {
    completed = !completed;
  };

  const updateTitle = (newTitle) => {
    title = newTitle;
  };

  const updatePriority = (newPriority) => {
    priority = newPriority;
  };

  const updateDueDate = (newDate) => {
    dueDate = newDate;
  };

  // Optional: serialize for storage
  const serialize = () => ({
    id,
    title,
    dueDate,
    priority,
    completed,
  });

  return {
    id,
    get title() { return title; },
    get dueDate() { return dueDate; },
    get priority() { return priority; },
    get completed() { return completed; },
    set priority(newPriority) { priority = newPriority; },
    toggleComplete,
    updateTitle,
    updatePriority,
    updateDueDate,
    serialize,
  };
};
