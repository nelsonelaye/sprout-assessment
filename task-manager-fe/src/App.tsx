import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createTask, getTasks, updateTaskStatus } from "./api/tasks.js";
import type { TaskStatus } from "./types/tasks.js";

const STATUSES: TaskStatus[] = ["Pending", "In Progress", "Completed"];

export default function App() {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<TaskStatus | "All">("All");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const createTaskMutation = useMutation({
    mutationFn: createTask,
    onSuccess: async () => {
      setTitle("");
      setDescription("");
      await queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => toast.error(error.message),
  });

  const updateStatusMutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
    onError: (error) => toast.error(error.message),
  });

  const onCreate = (event: FormEvent) => {
    event.preventDefault();
    createTaskMutation.mutate({
      title: title.trim(),
      description: description.trim() || null,
    });
  };

  const tasks = tasksQuery.data ?? [];

  const visible =
    filter === "All" ? tasks : tasks.filter((task) => task.status === filter);

  const error = tasksQuery.error?.message;

  return (
    <main>
      <h1>Task manager</h1>
      <form onSubmit={onCreate}>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Title"
          required
        />
        <input
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Description"
        />
        <button disabled={createTaskMutation.isPending}>
          {createTaskMutation.isPending ? "Saving..." : "Add task"}
        </button>
      </form>
      <label>
        Filter{" "}
        <select
          value={filter}
          onChange={(event) =>
            setFilter(event.target.value as TaskStatus | "All")
          }
        >
          <option value="All">All</option>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>
      {tasksQuery.isPending && <p>Loading tasks...</p>}
      {error && <p role="alert">{error}</p>}
      {tasksQuery.isSuccess && visible.length === 0 && <p>No tasks found.</p>}
      <ul>
        {visible.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong>
            {task.description && <p>{task.description}</p>}
            <select
              value={task.status}
              disabled={updateStatusMutation.isPending}
              onChange={(event) =>
                updateStatusMutation.mutate({
                  id: task.id,
                  status: event.target.value as TaskStatus,
                })
              }
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </li>
        ))}
      </ul>
    </main>
  );
}
