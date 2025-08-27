import "../styles/components/Task.css";
import { createEl, appendChildren, createInput } from "../utils/dom.js";

export const Task = (task, callbacks) => {
  const { onToggle, onDelete, onEdit } = callbacks;

  const el = createEl("div", ["task"]);
  if (task.priority === "High") el.classList.add("urgent");
  if (task.completed) el.classList.add("completed"); // apply initial state

  // Checkbox
  const checkbox = createInput("checkbox", ["task-checkbox"]);
  checkbox.checked = task.completed;
  checkbox.addEventListener("change", () => {
    onToggle(task, "completed");
    el.classList.toggle("completed", task.completed); // update style
  });

  // Title (editable)
  const titleSpan = createEl("span", ["task-title"], task.title);
  titleSpan.addEventListener("dblclick", () => {
    const input = createInput("text", ["edit-task-input"], task.title);
    el.replaceChild(input, titleSpan);
    input.focus();

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        const newTitle = input.value.trim();
        if (newTitle) onEdit(task, newTitle);
      }
    });

    input.addEventListener("blur", () => {
      el.replaceChild(titleSpan, input);
    });
  });

  // Delete button
  const deleteBtn = createEl("button", ["delete-task-btn"], "×");
  deleteBtn.addEventListener("click", () => onDelete(task));

  // Urgency toggle button
  const urgentBtn = createEl("button", ["urgent-btn"], task.priority === "High" ? "⚡" : "☆");
  urgentBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent triggering other click events
    onToggle(task, "priority"); // re-render via callback
  });

  appendChildren(el, [checkbox, titleSpan, deleteBtn, urgentBtn]);
  return el;
};
