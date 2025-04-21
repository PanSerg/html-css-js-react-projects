function clearAllTasks(container) {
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

export default clearAllTasks;
