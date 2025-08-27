import { createEl } from "../utils/dom.js";
import "../styles/components/Project.css";

export const ProjectItem = (
  project,
  isActive,
  { onSelect, onEdit, onDelete }
) => {
  const container = createEl("div", ["project-item"]);
  if (isActive) container.classList.add("active");

  // Colored border indicator
  container.style.borderLeft = `4px solid ${project.color}`;

  // Project title (text or input if editing)
  const titleEl = createEl("span", ["project-title"], project.name);

  // Edit input (hidden by default)
  const editInput = createEl("input", ["edit-project-input"]);
  editInput.value = project.name;
  editInput.style.display = "none";

  // Actions (edit + delete buttons)
  const actions = createEl("div", ["project-actions"]);

  const editBtn = createEl("button", ["edit-project-btn"], "✎");
  const deleteBtn = createEl("button", ["delete-project-btn"], "🗑");

  actions.append(editBtn, deleteBtn);

  // --- Event handlers ---
  container.addEventListener("click", (e) => {
    // Avoid firing when clicking buttons
    if (e.target === editBtn || e.target === deleteBtn) return;
    onSelect(project);
  });

  editBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    titleEl.style.display = "none";
    editInput.style.display = "inline-block";
    editInput.focus();
  });

  editInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      const newName = editInput.value.trim();
      if (newName) {
        onEdit(project, newName);
      }
    }
  });

  editInput.addEventListener("blur", () => {
    const newName = editInput.value.trim();
    if (newName) {
      onEdit(project, newName);
    } else {
      // restore old
      editInput.value = project.name;
      titleEl.style.display = "inline";
      editInput.style.display = "none";
    }
  });

  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    onDelete(project);
  });

  // Assemble
  container.append(titleEl, editInput, actions);
  return container;
};
