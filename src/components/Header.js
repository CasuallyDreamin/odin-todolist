import { createEl, appendChildren, createInput } from "../utils/dom.js";
import "../styles/components/Header.css";

export const Header = () => {
  const container = createEl("header", ["header"]);

  // App title
  const title = createEl("h1", ["app-title"], "CasuallyDreamin's Odin TodoList");

  // Optional: search input
  const searchInput = createInput("text", ["search-input"]);
  searchInput.placeholder = "Search tasks...";

  appendChildren(container, [title, searchInput]);
  return container;
};
