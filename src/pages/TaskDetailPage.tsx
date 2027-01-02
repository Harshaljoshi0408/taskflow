
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Task } from "../types";
import api from "../services/api";

type ApiTodo = {
  id: number;
  todo: string;
  completed: boolean;
};

export default function TaskDetailPage() {
  const { id } = useParams();
  const [tasks] = useLocalStorage<Task[]>("tasks", []);
  const [apiTask, setApiTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const localTask = tasks.find((task) => task.id === id);

  useEffect(() => {
    if (!id?.startsWith("api-")) return;

    let cancelled = false;

    async function fetchTask() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get<ApiTodo>(
          `/todos/${id!.replace("api-", "")}`
        );

        if (!cancelled) {
          setApiTask({
            id: `api-${response.data.id}`,
            title: response.data.todo,
            done: response.data.completed,
          });
        }
      } catch {
        if (!cancelled) {
          setError("Could not load task details.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchTask();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const task = localTask ?? apiTask;

  return (
    <main className="app-container">
      <section className="task-board">
        <h1>Task Details</h1>

        {loading ? (
          <p>Loading task details...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : task ? (
          <>
            <h2>{task.title}</h2>
            <p>Status: {task.done ? "Completed" : "Active"}</p>
            <p>Task ID: {task.id}</p>
          </>
        ) : (
          <p>Task not found.</p>
        )}

        <Link to="/tasks">← Back to Tasks</Link>
      </section>
    </main>
  );
}
