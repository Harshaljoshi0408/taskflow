
import { useState } from "react";
import Header from "../../components/Header";
import AddTaskForm from "../../components/AddTaskForm";
import TaskList from "../../components/TaskList";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import type { Filter, Task } from "../../types";

export default function TaskBoard() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [filter, setFilter] = useState<Filter>("all");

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

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      </section>

      <footer className="app-footer">
        {tasks.length} total tasks · {openCount} remaining
      </footer>
    </main>
  );
}
