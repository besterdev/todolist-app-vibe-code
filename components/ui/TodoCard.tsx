import { StatusBadgeSelect } from "@/components/ui/StatusBadgeSelect";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { TrashIcon } from "lucide-react";

export interface Todo {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: string;
}

interface TodoCardProps {
  todo: Todo;
  onStatusChange: (id: number, status: string) => void;
  onDelete: (id: number) => void;
}

export function TodoCard({ todo, onStatusChange, onDelete }: TodoCardProps) {
  return (
    <li className="flex flex-col border gap-4 rounded-lg shadow-lg p-6 relative">
      <div className="flex items-center gap-2 justify-between">
        <span
          className={cn(
            "font-semibold text-2xl",
            todo.status === "success" ? "line-through" : ""
          )}
        >
          {todo.title}
        </span>
        <StatusBadgeSelect
          status={todo.status}
          onChange={(status) => onStatusChange(todo.id, status)}
        />
      </div>
      {todo.description && (
        <p
          className={cn(
            "text-stone-600 text-xl line-clamp-2",
            todo.status === "success" ? "line-through" : ""
          )}
        >
          {todo.description}
        </p>
      )}
      {todo.dueDate && (
        <p className="text-xs text-muted-foreground">Due: {todo.dueDate}</p>
      )}
    </li>
  );
}
