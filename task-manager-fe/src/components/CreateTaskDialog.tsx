import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { createTask } from "../api/tasks.js";

export const CreateTaskDialog = () => {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const createTaskMutation = useMutation({
    mutationFn: createTask,
    onSuccess: async () => {
      toast.success("Task created");
      setTitle("");
      setDescription("");
      setOpen(false);
      await queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
    onError: (error) => toast.error(error.message),
  });

  const onOpenChange = (next: boolean) => {
    if (!next && createTaskMutation.isPending) return;
    setOpen(next);
    if (!next) {
      setTitle("");
      setDescription("");
    }
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextTitle = title.trim();
    if (!nextTitle) return;
    createTaskMutation.mutate({
      title: nextTitle,
      description: description.trim() || null,
    });
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger className="create-button">+ Create Task</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay" />
        <Dialog.Content className="dialog" aria-describedby={undefined}>
          <Dialog.Title className="dialog-title">Create task</Dialog.Title>
          <form className="dialog-form" onSubmit={onSubmit}>
            <label>
              Title
              <input
                name="title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                required
                disabled={createTaskMutation.isPending}
              />
            </label>
            <label>
              Description
              <input
                name="description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                disabled={createTaskMutation.isPending}
              />
            </label>
            <div className="dialog-actions">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="button-quiet"
                  disabled={createTaskMutation.isPending}
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="submit"
                className="button-primary"
                disabled={createTaskMutation.isPending}
              >
                {createTaskMutation.isPending ? "Saving..." : "Add task"}
              </button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
