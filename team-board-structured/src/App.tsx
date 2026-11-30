import { useEffect, useState, type FormEvent } from "react";
import {
  MAX_TITLE,
  STATUSES,
  STORAGE_KEY,
  createTask,
  deleteTask,
  loadTasks,
  moveTask,
  saveTasks,
  validateTitle,
  type Task,
} from "./board";

const dateFormatter = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });

function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? "Unknown" : dateFormatter.format(date);
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Keep two open tabs in sync (extra edge case beyond the brief).
  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key === null || event.key === STORAGE_KEY) {
        setTasks(loadTasks());
      }
    }

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = validateTitle(title);
    if (message) {
      setError(message);
      return;
    }

    setTasks((current) => [createTask(title, assignee), ...current]);
    setTitle("");
    setAssignee("");
    setError(null);
  }

  return (
    <div className="app">
      <header className="hero">
        <div>
          <h1>Team Board</h1>
          <p>Track a small team's tasks across three simple columns.</p>
        </div>
        <span className="badge">Saved in this browser</span>
      </header>

      <form className="composer" onSubmit={handleSubmit} noValidate>
        <div className="field field--grow">
          <label htmlFor="task-title">Task title</label>
          <input
            id="task-title"
            value={title}
            maxLength={MAX_TITLE}
            onChange={(event) => {
              setTitle(event.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g. Write PRD draft"
            autoComplete="off"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "title-error" : "title-hint"}
          />
        </div>

        <div className="field">
          <label htmlFor="task-assignee">Assignee (optional)</label>
          <input
            id="task-assignee"
            value={assignee}
            onChange={(event) => setAssignee(event.target.value)}
            placeholder="e.g. Lan"
            autoComplete="off"
          />
        </div>

        <button className="primary" type="submit">
          Add task
        </button>

        <div className="composer__meta">
          {error ? (
            <p className="error" id="title-error" role="alert">
              {error}
            </p>
          ) : (
            <p className="hint" id="title-hint">
              Title is required · {title.length}/{MAX_TITLE} characters
            </p>
          )}
        </div>
      </form>

      <section className="board" aria-label="Task board">
        {STATUSES.map((column) => {
          const items = tasks.filter((task) => task.status === column.id);

          return (
            <section
              key={column.id}
              className={`column column--${column.id}`}
              aria-labelledby={`column-${column.id}`}
            >
              <header className="column__header">
                <h2 id={`column-${column.id}`}>{column.label}</h2>
                <span className="count">{items.length}</span>
              </header>

              <div className="cards">
                {items.length === 0 ? (
                  <p className="empty">No tasks yet.</p>
                ) : (
                  items.map((task) => (
                    <article className="card" key={task.id}>
                      <h3>{task.title}</h3>
                      <dl className="meta">
                        <div>
                          <dt>Assignee</dt>
                          <dd>{task.assignee || "Unassigned"}</dd>
                        </div>
                        <div>
                          <dt>Created</dt>
                          <dd>{formatDate(task.createdAt)}</dd>
                        </div>
                      </dl>

                      <div className="actions">
                        <button
                          type="button"
                          onClick={() => setTasks((current) => moveTask(current, task.id, -1))}
                          disabled={task.status === "todo"}
                          aria-label={`Move "${task.title}" left`}
                        >
                          ←
                        </button>
                        <button
                          type="button"
                          onClick={() => setTasks((current) => moveTask(current, task.id, 1))}
                          disabled={task.status === "done"}
                          aria-label={`Move "${task.title}" right`}
                        >
                          →
                        </button>
                        <button
                          type="button"
                          className="danger"
                          onClick={() => setTasks((current) => deleteTask(current, task.id))}
                          aria-label={`Delete "${task.title}"`}
                        >
                          Delete
                        </button>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </section>
          );
        })}
      </section>

      <footer className="footer">
        <span>{tasks.length} task{tasks.length === 1 ? "" : "s"} in total</span>
        <span>React + Vite + TypeScript · data stays in localStorage</span>
      </footer>
    </div>
  );
}
