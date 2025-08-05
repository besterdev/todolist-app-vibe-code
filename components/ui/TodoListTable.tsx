import { Todo, TodoCard } from "@/components/ui/TodoCard";

interface TodoListTableProps {
  todos: Todo[];
  onStatusChange: (id: number, status: string) => void;
  onDelete: (id: number) => void;
}

export function TodoListTable({
  todos,
  onStatusChange,
  onDelete,
}: TodoListTableProps) {
  if (todos.length === 0) {
    return (
      <div className="text-muted-foreground text-center">No todos yet!</div>
    );
  }
  return (
    <ul className="flex flex-col gap-3">
      {todos.map((todo) => (
        <TodoCard
          key={todo.id}
          todo={todo}
          onStatusChange={onStatusChange}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
