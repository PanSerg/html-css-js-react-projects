import clearAllTasks from "./clearAllTasks.js";
import makeListMarkup from "./render.js";
import setCursorToEnd from "./setCursorToEnd.js";

const form = document.querySelector(".form");
const container = document.querySelector(".tasks-container");
const clearBtn = document.querySelector(".clear-btn");
const tasksList = document.querySelector(".tasks-list");

form.addEventListener("submit", onSubmit);
container.addEventListener("click", handleContainerClick);
clearBtn.addEventListener("click", () => clearAllTasks(container));

function onSubmit(e) {
  e.preventDefault();
  const inputValue = e.target.elements.message.value.trim();

  if (!inputValue) {
    return;
  }

  const obj = createDataTask(inputValue);
  saveData(obj);
  const newMarkup = makeListMarkup([obj]);
  addListMarkupToHTML(newMarkup);

  e.target.reset();
}

function saveData(value) {
  const allTasks = getData();
  allTasks.unshift(value);
  localStorage.setItem("tasks", JSON.stringify(allTasks));
}

function getData() {
  const data = localStorage.getItem("tasks");
  return data ? JSON.parse(data) : [];
}

function createDataTask(value) {
  return { id: Date.now(), value, checked: false };
}

function init() {
  const currentData = getData();
  const markup = makeListMarkup(currentData);
  addListMarkupToHTML(markup);

  currentData.forEach((task) => {
    if (task.checked) {
      const taskEl = document.querySelector(`.body[data-id="${task.id}"]`);
      if (!taskEl) return;

      const textEl = document.querySelector(".text");
      const changeIcon = taskEl.querySelector(".task-change");

      taskEl.classList.add("checked");
      textEl.style.textDecoration = "inline-through";
      if (changeIcon) changeIcon.style.display = "none";
    }
  });
}

function addListMarkupToHTML(markup) {
  tasksList.insertAdjacentHTML("afterbegin", markup);
}

init();

function handleContainerClick(e) {
  const deleteBtn = e.target.closest(".task-delete");
  const checkbox = e.target.closest("input[type='checkbox']");
  const taskEl = e.target.closest(".body");
  const editBtn = e.target.closest(".task-change");

  if (deleteBtn) {
    const taskEl = deleteBtn.closest(".body");
    const taskId = Number(taskEl.dataset.id);
    taskEl.remove();

    const allTasks = getData();
    const updateTasks = allTasks.filter((task) => task.id !== taskId);
    localStorage.setItem("tasks", JSON.stringify(updateTasks));
  }

  if (checkbox) {
    const taskId = Number(taskEl.dataset.id);
    const allTasks = getData();

    const updatedTasks = allTasks.map((task) => {
      if (task.id === taskId) {
        task.checked = checkbox.checked;
      }
      return task;
    });

    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    const textEl = taskEl.querySelector(".text");
    const changeIcon = taskEl.querySelector(".task-change");
    const deleteIcon = taskEl.querySelector(".task-delete");

    textEl.style.textDecoration = checkbox.checked ? "line-through" : "none";

    if (checkbox.checked) {
      taskEl.classList.add("checked");
      if (changeIcon) changeIcon.style.display = "none";
    } else {
      taskEl.classList.remove("checked");
      if (changeIcon) changeIcon.style.display = "";
      if (deleteIcon) deleteIcon.style.display = "";
    }

    return;
  }

  if (editBtn) {
    const textEl = taskEl.querySelector(".text");
    const madeIcon = taskEl.querySelector(".task-made");
    const changeIcon = taskEl.querySelector(".task-change");
    const deleteIcon = taskEl.querySelector(".task-delete");

    textEl.setAttribute("contenteditable", "true");
    textEl.focus();
    setCursorToEnd(textEl);
    taskEl.classList.add("editing");

    madeIcon.style.display = "block";
    changeIcon.style.display = "none";
    deleteIcon.style.display = "none";

    const save = () => {
      textEl.removeAttribute("contenteditable");
      taskEl.classList.remove("editing");

      const newText = textEl.textContent.trim();
      const taskId = Number(taskEl.dataset.id);
      const allTasks = getData();
      const updateTasks = allTasks.map((task) => {
        if (task.id === taskId) {
          task.value = newText;
        }
        return task;
      });

      localStorage.setItem("tasks", JSON.stringify(updateTasks));

      madeIcon.style.display = "none";
      changeIcon.style.display = "";
      deleteIcon.style.display = "";
    };

    textEl.addEventListener("blur", save, { once: true });

    textEl.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          save();
          textEl.blur();
        }
      },
      { once: true }
    );
  }
}

container.addEventListener("input", handleTextareaResize);
form.addEventListener("input", handleTextareaResize);

function handleTextareaResize(e) {
  if (e.target.classList.contains("input")) {
    e.target.style.height = "auto";
    e.target.style.height = e.target.scrollHeight + "px";
  }
}
