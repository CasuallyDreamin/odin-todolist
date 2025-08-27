import { Task } from "./Task.js";

export const Project = (name, color = "#3498db") => {
  const id = `proj-${Date.now()}`;
  const tasks = [];

  // Methods
  const addTask = (task) => {
    tasks.push(task);
  };

  const removeTask = (taskId) => {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) tasks.splice(index, 1);
  };

  const getTask = (taskId) => tasks.find(t => t.id === taskId);

  const updateName = (newName) => {
    name = newName;
  };

  const getCompletedTasks = () => tasks.filter(t => t.completed);
  const getPendingTasks = () => tasks.filter(t => !t.completed);

  // Optional: serialize for storage
  const serialize = () => ({
    id,
    name,
    color,
    tasks: tasks.map(t => t.serialize()),
  });

  return {
    id,
    get name() { return name; },
    get color() { return color; },
    get tasks() { return tasks; },
    set name(newName) { name = newName; },
    addTask,
    removeTask,
    getTask,
    updateName,
    getCompletedTasks,
    getPendingTasks,
    serialize,
  };
};
