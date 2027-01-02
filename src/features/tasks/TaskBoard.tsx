
import { useEffect, useState } from "react";
import Header from "../../components/Header";
import AddTaskForm from "../../components/AddTaskForm";
import TaskList from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types";
import api from "../../services/api";

type ApiTodo = {
  id: number;
  todo: string;
  completed: boolean;
};

type TodosResponse = {
  todos: ApiTodo[];
};

export default function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function fetchTasks() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get<TodosResponse>("/todos?limit=10");

        if (cancelled) return;

        const apiTasks: Task[] = response.data.todos.map((todo) => ({
          id: `api-${todo.id}`,
          title: todo.todo,
          done: todo.completed,
        }));

        setTasks((currentTasks) => {
          const localTasks = currentTasks.filter(
            (task) => !task.id.startsWith("api-")
          );
          return [...apiTasks, ...localTasks];
        });
      } catch {
        if (!cancelled) {
          setError("Tasks could not be loaded. Please try again.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchTasks();

    return () => {
      cancelled = true;
    };
  }, [setTasks]);

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      done: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  function toggleTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id: string) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  }

  const openCount = tasks.filter((task) => !task.done).length;

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true;
  });

  return (
    <main className="app-container">
      <Header openCount={openCount} />

      <section className="task-board">
        <AddTaskForm onAdd={addTask} />

        <div className="filter-bar" aria-label="Filter tasks">
          <button
            type="button"
            className={filter === "all" ? "filter-button selected" : "filter-button"}
            onClick={() => setFilter("all")}
          >
            All
          </button>
          <button
            type="button"
            className={filter === "active" ? "filter-button selected" : "filter-button"}
            onClick={() => setFilter("active")}
          >
            Active
          </button>
          <button
            type="button"
            className={filter === "done" ? "filter-button selected" : "filter-button"}
            onClick={() => setFilter("done")}
          >
            Done
          </button>
        </div>

        {loading ? (
          <p>Loading tasks...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        )}
      </section>

      <footer className="app-footer">
        {tasks.length} total tasks · {openCount} remaining
      </footer>
    </main>
  );
}
