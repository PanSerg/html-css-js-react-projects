function clearAllTasks(container) {
  localStorage.removeItem("tasks");

  container.querySelector(".tasks-list").innerHTML = "";
}

export default clearAllTasks;
