import "./styles/base/themes.css";
import "./styles/base/base.css";
import "./styles/base/layout.css";

import { storage } from "./utils/storage.js";
import { Project } from "./utils/factories/Project.js";
import { Task } from "./utils/factories/Task.js";

import { Header } from "./components/Header.js";
import { Sidebar } from "./components/Sidebar.js";
import { TaskList } from "./components/TaskList.js";

import { createEl, appendChildren, clearChildren } from "./utils/dom.js";

// ------------------------
// 1. Load projects
// ------------------------
let projects = storage.load();

if (projects.length === 0) {
  const defaultProject = Project("Default Project");
  projects.push(defaultProject);
  storage.save(projects);
}

let activeProject = projects[0];

// ------------------------
// 2. Render Header
// ------------------------
const headerContainer = document.getElementById("header");
appendChildren(headerContainer, [Header()]);
// Grab the search input
const searchInput = document.querySelector(".search-input");
let searchQuery = "";

searchInput.addEventListener("input", () => {
  searchQuery = searchInput.value.trim().toLowerCase();
  renderTasks(searchQuery);
});
// ------------------------
// 3. Main container for tasks
// ------------------------
const mainContainer = document.getElementById("main");

// Task input + Add button
const taskInputContainer = createEl("div", ["task-input-container"]);
const taskInput = createEl("input", ["task-input"]);
taskInput.placeholder = "New task...";
const addTaskBtn = createEl("button", ["add-task-btn"], "Add Task");

appendChildren(taskInputContainer, [taskInput, addTaskBtn]);
mainContainer.prepend(taskInputContainer);

// ------------------------
// 4. Render tasks
// ------------------------
function renderTasks(searchQuery = "") {
  clearChildren(mainContainer);
  if (!activeProject) {
    const emptyMsg = createEl("p", [], "No projects available. Add a project first.");
    mainContainer.appendChild(emptyMsg);
    return;
  }

  mainContainer.appendChild(taskInputContainer);

  let filteredTasks = activeProject.tasks;
  if (searchQuery) {
    filteredTasks = filteredTasks.filter(task =>
      task.title.toLowerCase().includes(searchQuery)
    );
  }

  appendChildren(mainContainer, [
    TaskList(filteredTasks, {
      onToggle: (task, type) => {
        if (type === "completed") {
          task.toggleComplete();
        } else if (type === "priority") {
          task.priority = task.priority === "High" ? "Low" : "High";
        }
        storage.save(projects);
        renderTasks(searchQuery);
      },
      onDelete: (task) => {
        activeProject.removeTask(task.id);
        storage.save(projects);
        renderTasks(searchQuery);
      },
      onEdit: (task, newTitle) => {
        task.updateTitle(newTitle);
        storage.save(projects);
        renderTasks(searchQuery);
      }
    })
  ]);
}

// Add task logic
const addTask = () => {
  if (!activeProject) return; // nothing to add to
  const title = taskInput.value.trim();
  if (!title) return;

  const newTask = Task(title);
  activeProject.addTask(newTask);
  storage.save(projects);
  taskInput.value = "";
  renderTasks();
};

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Initial render
renderTasks();

// ------------------------
// Sidebar integration
// ------------------------
const sidebarContainer = document.getElementById("sidebar");
let addingProject = false;
let projectBeingEditedId = null;
function renderSidebar() {
  clearChildren(sidebarContainer);

  appendChildren(
    sidebarContainer,
    [Sidebar(
      projects,
      activeProject,
      (selectedProject) => { // onSelectProject
        activeProject = selectedProject;
        searchQuery = "";
        searchInput.value = "";
        renderTasks();
        renderSidebar(); // update active highlight
      },
      (projectName, startAdding = false) => { // onAddProject
        if (startAdding) {
          addingProject = true;
          renderSidebar(); // render input field
          return;
        }

        if (!projectName || !projectName.trim()) {
          addingProject = false;
          renderSidebar(); // cancel adding if empty
          return;
        }

        const newProject = Project(projectName.trim());
        projects.push(newProject);
        storage.save(projects);
        addingProject = false;
        renderSidebar();
      },
      (project, newName = null) => { // onEditProject / start editing
        if (newName === null) {
          // Start editing
          projectBeingEditedId = project.id;
          renderSidebar();
          return;
        }

        // Finish editing
        if (!newName.trim()) {
          projectBeingEditedId = null;
          renderSidebar(); // cancel edit if empty
          return;
        }

        project.name = newName.trim();
        storage.save(projects);
        projectBeingEditedId = null;
        renderSidebar();
      },
      (project) => { // onDeleteProject
        const index = projects.findIndex(p => p.id === project.id);
        if (index !== -1) {
          projects.splice(index, 1);
          if (activeProject?.id === project.id) {
            activeProject = projects[0] || null; // fallback
          }
          storage.save(projects);
          if (activeProject) renderTasks();
          renderSidebar();
        }
      },
      addingProject,
      projectBeingEditedId
    )]
  );
}

renderSidebar();
