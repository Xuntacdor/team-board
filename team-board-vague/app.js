// Vague-prompt version: no build step, no persistence, no validation.
const tasks = [];

const form = document.getElementById("task-form");
const titleInput = document.getElementById("title");
const assigneeInput = document.getElementById("assignee");

const columns = {
  todo: document.getElementById("todo"),
  doing: document.getElementById("doing"),
  done: document.getElementById("done"),
};

const counts = {
  todo: document.getElementById("count-todo"),
  doing: document.getElementById("count-doing"),
  done: document.getElementById("count-done"),
};

form.addEventListener("submit", (event) => {
  event.preventDefault();

  tasks.push({
    id: String(Date.now()),
    title: titleInput.value,
    assignee: assigneeInput.value,
    status: "todo",
  });

  form.reset();
  titleInput.focus();
  render();
});

function moveTask(id, direction) {
  const order = ["todo", "doing", "done"];
  const task = tasks.find((item) => item.id === id);
  if (!task) return;

  const nextIndex = order.indexOf(task.status) + direction;
  if (nextIndex < 0 || nextIndex >= order.length) return;

  task.status = order[nextIndex];
  render();
}

function removeTask(id) {
  const index = tasks.findIndex((item) => item.id === id);
  if (index !== -1) tasks.splice(index, 1);
  render();
}

function render() {
  Object.keys(columns).forEach((status) => {
    const list = columns[status];
    const items = tasks.filter((task) => task.status === status);

    list.innerHTML = "";
    counts[status].textContent = String(items.length);

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "No tasks yet.";
      list.appendChild(empty);
      return;
    }

    items.forEach((task) => {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      title.textContent = task.title || "(untitled)";
      card.appendChild(title);

      const assignee = document.createElement("p");
      assignee.className = "assignee";
      assignee.textContent = task.assignee || "Unassigned";
      card.appendChild(assignee);

      const actions = document.createElement("div");
      actions.className = "actions";

      const left = document.createElement("button");
      left.type = "button";
      left.textContent = "\u2190";
      left.disabled = task.status === "todo";
      left.addEventListener("click", () => moveTask(task.id, -1));
      actions.appendChild(left);

      const right = document.createElement("button");
      right.type = "button";
      right.textContent = "\u2192";
      right.disabled = task.status === "done";
      right.addEventListener("click", () => moveTask(task.id, 1));
      actions.appendChild(right);

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "danger";
      remove.textContent = "Delete";
      remove.addEventListener("click", () => removeTask(task.id));
      actions.appendChild(remove);

      card.appendChild(actions);
      list.appendChild(card);
    });
  });
}

render();
