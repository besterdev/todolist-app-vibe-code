"use client";

import { useState } from "react";
import { toast } from "sonner";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { TodoListTable } from "@/components/ui/TodoListTable";
import { AddTodoDialog } from "@/components/ui/AddTodoDialog";

interface Todo {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  status: string;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([
    {
      id: 1,
      title: "Learn React",
      description: "Read the React documentation and build a sample app.",
      dueDate: "2025-07-01",
      status: "todo",
    },
    {
      id: 2,
      title: "Build a Todo List",
      description: "Create a todo list app with all features.",
      dueDate: "2025-07-10",
      status: "inprogress",
    },
    {
      id: 3,
      title: "Wait for Code Review",
      description: "Pending review from the team before merging.",
      dueDate: "2025-07-15",
      status: "pending",
    },
    {
      id: 4,
      title: "Deploy to Production",
      description: "Successfully deployed the app to production.",
      dueDate: "2025-07-20",
      status: "success",
    },
  ]);

  const addTodo = (newTodo: Omit<Todo, "id">) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        ...newTodo,
      },
    ]);
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
    toast.error("Todo deleted");
  };

  const updateStatus = (id: number, status: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, status } : todo))
    );
    toast("Status updated to " + status);
  };

  return (
    <div className="mx-auto flex min-h-screen flex-col items-center justify-center bg-background">
      <Card className="w-full max-w-md mt-10">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Todo List</CardTitle>
          <AddTodoDialog onAddTodo={addTodo} />
        </CardHeader>
        <CardContent>
          <TodoListTable
            todos={todos}
            onStatusChange={updateStatus}
            onDelete={deleteTodo}
          />
        </CardContent>
      </Card>
    </div>
  );
}
