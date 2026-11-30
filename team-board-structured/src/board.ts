export type Status = "todo" | "doing" | "done";

export interface Task {
  id: string;
  title: string;
  assignee: string;
  status: Status;
  createdAt: string;
}

export const MAX_TITLE = 80;
export const STORAGE_KEY = "team-board.tasks.v1";

export const STATUSES: ReadonlyArray<{ id: Status; label: string }> = [
  { id: "todo", label: "To do" },
  { id: "doing", label: "Doing" },
  { id: "done", label: "Done" },
];

const ORDER: readonly Status[] = ["todo", "doing", "done"];

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.title === "string" &&
    typeof candidate.assignee === "string" &&
    typeof candidate.createdAt === "string" &&
    !Number.isNaN(new Date(candidate.createdAt).getTime()) &&
    ORDER.includes(candidate.status as Status)
  );
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isTask) : [];
  } catch {
    // Corrupted JSON or storage blocked: start with a clean board.
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Storage may be full or unavailable (private mode); the UI still works.
  }
}

export function validateTitle(title: string): string | null {
  const trimmed = title.trim();
  if (!trimmed) return "Title is required.";
  if (trimmed.length > MAX_TITLE) return `Title must be ${MAX_TITLE} characters or fewer.`;
  return null;
}

export function createTask(title: string, assignee: string): Task {
  return {
    id: crypto.randomUUID(),
    title: title.trim(),
    assignee: assignee.trim(),
    status: "todo",
    createdAt: new Date().toISOString(),
  };
}

export function moveTask(tasks: Task[], id: string, direction: -1 | 1): Task[] {
  return tasks.map((task) => {
    if (task.id !== id) return task;

    const index = ORDER.indexOf(task.status);
    const next = ORDER[Math.min(ORDER.length - 1, Math.max(0, index + direction))];
    return next === task.status ? task : { ...task, status: next };
  });
}

export function deleteTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}
