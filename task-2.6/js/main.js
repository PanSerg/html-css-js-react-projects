const form = document.querySelector(".form");
const container = document.querySelector(".tasks-container");
const clearBtn = document.querySelector(".clear-btn");

form.addEventListener("submit", onSubmit);
container.addEventListener("click", handleContainerClick);
clearBtn.addEventListener("click", clearAllTasks);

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
  allTasks.push(value);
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
}

function addListMarkupToHTML(markup) {
  container.insertAdjacentHTML("beforeend", markup);
}

function makeListMarkup(arr = []) {
  return arr
    .map(({ id, value, checked }) => {
      return `
        <div class="body" data-id="${id}">
          <div class="task-number">
            <div class="checkbox">
              <label class="custom-checkbox">
                <input type="checkbox" ${checked ? "checked" : ""}/>
                <span class="check-item"></span>
              </label>
            </div>
            <div class="divider">
              <img src="./img/Divider.svg" alt="divider" />
            </div>
            <ul class="list">
              <li class="item">
                <p class="text">${value}</p>
              </li>
            </ul>
          </div>
          <div class="methods">
            <div class="task-change">
              <img src="./img/Icon-change.svg" alt="change" />
            </div>
            <div class="task-delete">
              <img src="./img/Icon-delete.svg" alt="delete" />
            </div>
            <div class="task-made">
              <img src="./img/Icon-made.svg" alt="made" />
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

init();

function handleContainerClick(e) {
  const deleteBtn = e.target.closest(".task-delete");
  const checkbox = e.target.closest("input[type='checkbox']");

  if (deleteBtn) {
    const taskEl = deleteBtn.closest(".body");
    const taskId = Number(taskEl.dataset.id);
    taskEl.remove();

    const allTasks = getData();
    const updateTasks = allTasks.filter((task) => task.id !== taskId);
    localStorage.setItem("tasks", JSON.stringify(updateTasks));
  }

  if (checkbox) {
    const taskEl = checkbox.closest(".body");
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
    const deleteEl = taskEl.querySelector(".task-delete");

    textEl.style.textDecoration = checkbox.checked ? "line-through" : "none";
    // changeIcon.style.display = checkbox.checked ? "none" : "block";
    // deleteEl.style.display = checkbox.checked ? "none" : "block";

    if (checkbox.checked) {
      taskEl.classList.add("checked");
    } else {
      taskEl.classList.remove("checked");
    }
  }
}

function clearAllTasks() {
  localStorage.removeItem("tasks");
  container.innerHTML = `<form class="form">
          <input
            class="input"
            type="text"
            name="message"
            id="enter-task"
            placeholder="Type here to add a task..."
          />
          <button type="submit" class="add-btn">+ Add</button>
        </form>`;
}
