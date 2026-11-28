import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./DropdownMenu.js";
import { TASK_STATUSES, type TaskStatus } from "../types/tasks.js";

const STATUS_CLASS: Record<TaskStatus, string> = {
  Pending: "pending",
  "In Progress": "in-progress",
  Completed: "completed",
};

type StatusSelectProps = {
  status: TaskStatus;
  disabled: boolean;
  onChange: (status: TaskStatus) => void;
};

export const StatusSelect = ({
  status,
  disabled,
  onChange,
}: StatusSelectProps) => (
  <DropdownMenu>
    <DropdownMenuTrigger
      className={`lozenge lozenge-${STATUS_CLASS[status]}`}
      disabled={disabled}
    >
      {status}
      <span className="chevron" aria-hidden="true" />
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      {TASK_STATUSES.map((option) => (
        <DropdownMenuItem
          key={option}
          className={`lozenge lozenge-${STATUS_CLASS[option]}${option === status ? " is-current" : ""}`}
          onSelect={() => {
            if (option !== status) onChange(option);
          }}
        >
          {option}
        </DropdownMenuItem>
      ))}
    </DropdownMenuContent>
  </DropdownMenu>
);
