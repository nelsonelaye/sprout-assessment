import { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { toast } from "react-toastify";
import { getTasks, updateTaskStatus } from "./api/tasks.js";
import { CreateTaskDialog } from "./components/CreateTaskDialog.js";
import { SkeletonRows } from "./components/SkeletonRows.js";
import { StatusSelect } from "./components/StatusSelect.js";
import { TASK_STATUSES, type TaskStatus } from "./types/tasks.js";
import "./App.css";

const FILTERS: Array<TaskStatus | "All"> = ["All", ...TASK_STATUSES];

const App = () => {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<TaskStatus | "All">("All");

  const tasksQuery = useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });

  const updateStatusMutation = useMutation({
    mutationFn: updateTaskStatus,
    onSuccess: () => {
      toast.success("Task updated");
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => toast.error(error.message),
  });

  const tasks = tasksQuery.data ?? [];

  const displayTasks = useMemo(
    () =>
      filter === "All" ? tasks : tasks.filter((task) => task.status === filter),
    [filter, tasks],
  );

  const updatingId = updateStatusMutation.isPending
    ? updateStatusMutation.variables?.id
    : undefined;

  return (
    <main className="page">
      <header className="page-header">
        <h1 id="page-title">Tasks</h1>
      </header>

      <div className="toolbar">
        <div className="chips" role="group" aria-label="Filter by status">
          {FILTERS.map((option) => (
            <button
              key={option}
              type="button"
              className="chip"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>
        <CreateTaskDialog />
      </div>

      <section className="panel">
        <div className="table-scroll">
          <table aria-labelledby="page-title" aria-busy={tasksQuery.isPending}>
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Task</th>
                <th scope="col">Status</th>
                <th scope="col">Created</th>
              </tr>
            </thead>
            <tbody>
              {tasksQuery.isPending ? (
                <SkeletonRows />
              ) : tasksQuery.isError ? (
                <tr className="state-row">
                  <td colSpan={4} className="state state-error" role="alert">
                    {tasksQuery.error.message}
                  </td>
                </tr>
              ) : displayTasks.length === 0 ? (
                <tr className="state-row">
                  <td colSpan={4} className="state">
                    {tasks.length === 0
                      ? "No tasks yet."
                      : "No matching tasks."}
                  </td>
                </tr>
              ) : (
                displayTasks.map((task) => (
                  <tr key={task.id}>
                    <td className="key">{task.id}</td>
                    <td>
                      <span className="task-title" title={task.title}>
                        {task.title}
                      </span>
                      {task.description && (
                        <span
                          className="task-description"
                          title={task.description}
                        >
                          {task.description}
                        </span>
                      )}
                    </td>
                    <td>
                      <StatusSelect
                        status={task.status}
                        disabled={updatingId === task.id}
                        onChange={(status) =>
                          updateStatusMutation.mutate({ id: task.id, status })
                        }
                      />
                    </td>
                    <td className="created">
                      {dayjs(task.created_at).format("MMM D, YYYY, h:mm A")}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <footer className="panel-footer">
          <CreateTaskDialog />
          {tasksQuery.isSuccess && (
            <p className="count">
              {displayTasks.length} of {tasks.length}
            </p>
          )}
        </footer>
      </section>
    </main>
  );
};

export default App;
