const form = document.querySelector(".form");
const listEl = document.querySelector(".list");

form.addEventListener("submit", onSubmit);

function onSubmit(e) {
  e.preventDefault();
  const inputValue = e.target.elements.message.value.trim();

  if (!inputValue) {
    return;
  }

  const obj = createDataTask(inputValue);
  saveData(obj);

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
  listEl.insertAdjacentHTML("beforeend", markup);
}

function makeListMarkup(arr = []) {
  return arr
    .map((id, value, checked) => {
      return ` <li class="item ${checked ? "checked" : ""}" data-id=${id}>
                <p class="text">${value}</p>
              </li>`;
    })
    .join("");
}
