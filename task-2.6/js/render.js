function makeListMarkup(arr = []) {
  return arr
    .map(({ id, value, checked, isActive }) => {
      const classes = ["body"];
      if (checked) classes.push("checked");
      if (isActive) classes.push("active-task");

      return `
        <div class="body" data-id="${id}">
          <div class="task-number">
            <div class="checkbox">
              <label class="custom-checkbox">
                <input type="checkbox" ${checked ? "checked" : ""}/>
                <span class="check-item"></span>
              </label>
            </div>
            <div class="divider"></div>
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

export default makeListMarkup;
