import { Project } from "./factories/Project.js";
import { Task } from "./factories/Task.js";

const STORAGE_KEY = "projects";

export const storage = {
  /**
   * Save an array of Project objects to LocalStorage
   * Each project will serialize its tasks as plain JSON
   */
  save(projectsArray) {
    const raw = projectsArray.map(project => project.serialize());
    localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
  },

  /**
   * Load projects from LocalStorage
   * Returns an array of Project objects with fully functional methods
   */
  load() {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return raw.map(p => {
      const project = Project(p.name, p.color);
      p.tasks.forEach(t => project.addTask(Task(t.title, t.dueDate, t.priority, t.completed)));
      return project;
    });
  },

  /**
   * Clear all saved projects from LocalStorage
   */
  clear() {
    localStorage.removeItem(STORAGE_KEY);
  }
};
