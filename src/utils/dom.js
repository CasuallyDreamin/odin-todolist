/**
 * Create an element with optional classes and text content
 * @param {string} tag - HTML tag to create
 * @param {Array} classNames - array of class strings
 * @param {string} text - optional text content
 * @returns {HTMLElement}
 */
export const createEl = (tag, classNames = [], text = "") => {
  const el = document.createElement(tag);
  classNames.forEach(c => el.classList.add(c));
  if (text) el.textContent = text;
  return el;
};

/**
 * Append multiple children to a parent element
 * @param {HTMLElement} parent 
 * @param {Array} children 
 */
export const appendChildren = (parent, children) => {
  children.forEach(child => parent.appendChild(child));
};

/**
 * Clear all child elements from a container
 * @param {HTMLElement} container 
 */
export const clearChildren = (container) => {
  while (container.firstChild) {
    container.removeChild(container.firstChild);
  }
};

/**
 * Quick helper to create an input element
 * @param {string} type - input type (text, checkbox, etc.)
 * @param {Array} classNames - optional classes
 * @param {string} value - optional initial value
 * @returns {HTMLElement}
 */
export const createInput = (type = "text", classNames = [], value = "") => {
  const input = document.createElement("input");
  input.type = type;
  classNames.forEach(c => input.classList.add(c));
  if (value) input.value = value;
  return input;
};
