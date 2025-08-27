import { createEl, appendChildren } from "../utils/dom.js";
import { Project } from "./Project.js";
import "../styles/components/ProjectList.css";

export const ProjectList = (projects, activeProject, onSelect) => {
  const container = createEl("div", ["project-list"]);

  projects.forEach(p => {
    const projectEl = Project(p, onSelect);
    if (p.id === activeProject.id) projectEl.classList.add("active");
    container.appendChild(projectEl);
  });

  return container;
};
