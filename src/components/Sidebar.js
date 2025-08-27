import { createEl, appendChildren, createInput, clearChildren } from "../utils/dom.js";
import "../styles/components/Sidebar.css";

export const Sidebar = (
  projects,
  activeProject,
  onSelectProject,
  onAddProject,
  onEditProject,
  onDeleteProject,         // NEW callback
  addingProject,
  projectBeingEditedId
) => {
  const container = createEl("aside", ["sidebar"]);
  const projectListContainer = createEl("div", ["project-list-container"]);
  container.appendChild(projectListContainer);

  clearChildren(projectListContainer);

  projects.forEach((p) => {
    if (projectBeingEditedId === p.id) {
      // ------------------
      // Edit mode
      // ------------------
      const input = createInput("text", ["edit-project-input"], p.name);

      let alreadyEdited = false;
      const finishEdit = () => {
        if (alreadyEdited) return;
        alreadyEdited = true;
        const newName = input.value.trim();
        onEditProject(p, newName);
      };

      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") finishEdit();
      });

      input.addEventListener("blur", () => setTimeout(finishEdit, 0));

      projectListContainer.appendChild(input);
      setTimeout(() => input.focus(), 0); // ensure keyboard focus
    } else {
      // ------------------
      // Normal project item
      // ------------------
      const projectEl = createEl("div", ["project-item"]);
      if (p.id === activeProject.id) projectEl.classList.add("active");
      projectEl.style.borderLeft = `4px solid ${p.color}`;

      // Title
      const titleEl = createEl("span", ["project-title"], p.name);

      // Actions
      const actions = createEl("div", ["project-actions"]);
      const editBtn = createEl("button", ["edit-project-btn"], "✎");
      const deleteBtn = createEl("button", ["delete-project-btn"], "🗑");

      // Select project
      projectEl.addEventListener("click", (e) => {
        if (e.target === editBtn || e.target === deleteBtn) return;
        onSelectProject(p);
      });

      // Edit project
      // Edit project
      editBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        onEditProject(p); // notify index.js which project to edit
      });


      // Delete project
      deleteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        onDeleteProject(p);
      });

      actions.append(editBtn, deleteBtn);
      appendChildren(projectEl, [titleEl, actions]);

      projectListContainer.appendChild(projectEl);
    }
  });

  // ------------------
  // Add project flow
  // ------------------
  if (addingProject) {
    const input = createInput("text", ["edit-project-input"]);

    let alreadyAdded = false;
    const finishAdding = () => {
      if (alreadyAdded) return;
      alreadyAdded = true;
      const name = input.value.trim();
      if (name) onAddProject(name);
    };

    input.addEventListener("keypress", (e) => {
      if (e.key === "Enter") finishAdding();
    });

    input.addEventListener("blur", () => setTimeout(finishAdding, 0));

    projectListContainer.appendChild(input);
    setTimeout(() => input.focus(), 0);
  }

  // ------------------
  // Add button
  // ------------------
  const addProjectBtn = createEl("button", ["add-project-btn"], "+ Add Project");
  addProjectBtn.addEventListener("click", () => onAddProject(null, true));
  container.appendChild(addProjectBtn);

  return container;
};
