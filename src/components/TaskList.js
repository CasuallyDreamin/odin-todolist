import { createEl } from "../utils/dom.js";
import { Task } from "./Task.js";
import "../styles/components/TaskList.css";

export const TaskList = (tasks, { onToggle, onDelete, onEdit }) => {
  const container = createEl("div", ["task-list"]);

  tasks.forEach((task) => {
    const taskEl = Task(task, { onToggle, onDelete, onEdit });
    container.appendChild(taskEl);
  });

  return container;
};
