import { useState } from "react";
import { ChevronDownIcon, PlusIcon, X } from "lucide-react";
import * as Popover from "@radix-ui/react-popover";

import { Button } from "./button";
import { Input } from "./input";
import { Textarea } from "./textarea";
import { Calendar } from "./calendar";
import { Todo } from "./TodoCard";
import { toast } from "sonner";
import {
  Dialog,
  DialogTrigger,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogClose,
} from "./dialog";

interface AddTodoDialogProps {
  onAddTodo: (todo: Omit<Todo, "id">) => void;
}

export function AddTodoDialog({ onAddTodo }: AddTodoDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<string>("");
  const [calendarOpen, setCalendarOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Title is required");
      return;
    }

    onAddTodo({
      title: title.trim(),
      description: description.trim(),
      dueDate,
      status: "todo",
    });

    // Reset form and close dialog
    setTitle("");
    setDescription("");
    setDueDate("");
    setOpen(false);
    toast.success("Todo added");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon className="size-4 mr-1" /> Add Todo
        </Button>
      </DialogTrigger>
      <DialogPortal>
        <DialogOverlay />
        <DialogContent className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background rounded-lg shadow-lg p-6 w-full max-w-md">
          <div className="flex items-center justify-between mb-4">
            <DialogTitle className="text-lg font-semibold">
              Add New Todo
            </DialogTitle>
            <DialogClose asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <X className="size-4" />
              </Button>
            </DialogClose>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              placeholder="Title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 p-3"
              required
            />
            <Textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1 min-h-[100px] p-3 resize-none"
            />
            <Popover.Root open={calendarOpen} onOpenChange={setCalendarOpen}>
              <Popover.Trigger asChild>
                <Button
                  variant="outline"
                  id="date"
                  className="justify-between font-normal p-5"
                  type="button"
                >
                  {dueDate ? (
                    dueDate
                  ) : (
                    <p className="text-muted-foreground">Select date</p>
                  )}
                  <ChevronDownIcon />
                </Button>
              </Popover.Trigger>

              <Popover.Content
                align="start"
                className="z-50 bg-background rounded-md shadow-md p-2 border mt-2"
              >
                <Calendar
                  mode="single"
                  selected={dueDate ? new Date(dueDate) : undefined}
                  onSelect={(date: Date | undefined) => {
                    if (date) {
                      setDueDate(date.toISOString().slice(0, 10));
                      setCalendarOpen(false);
                    }
                  }}
                />
              </Popover.Content>
            </Popover.Root>
            <div className="flex justify-end gap-2 mt-2">
              <DialogClose asChild>
                <Button variant="outline" type="button">
                  Cancel
                </Button>
              </DialogClose>
              <Button type="submit">Add Todo</Button>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}
