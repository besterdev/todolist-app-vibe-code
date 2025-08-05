import { useState } from "react";
import { cn } from "@/lib/utils";

import {
  CircleDashed,
  CircleEllipsis,
  CheckCircle2,
  Timer,
  LucideIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

import { HoverCard, HoverCardContent, HoverCardTrigger } from "./hover-card";
import { Badge } from "./badge";

const STATUS_STYLES = {
  todo: {
    background: "bg-gray-100 dark:bg-gray-800",
    hover: "hover:bg-gray-200 dark:hover:bg-gray-700",
    text: "text-gray-600 dark:text-gray-300",
    icon: "text-gray-500",
  },
  inprogress: {
    background: "bg-blue-100 dark:bg-blue-900/30",
    hover: "hover:bg-blue-200 dark:hover:bg-blue-900/40",
    text: "text-blue-600 dark:text-blue-300",
    icon: "text-blue-500",
  },
  pending: {
    background: "bg-orange-100 dark:bg-orange-900/30",
    hover: "hover:bg-orange-200 dark:hover:bg-orange-900/40",
    text: "text-orange-600 dark:text-orange-300",
    icon: "text-orange-500",
  },
  success: {
    background: "bg-green-100 dark:bg-green-900/30",
    hover: "hover:bg-green-200 dark:hover:bg-green-900/40",
    text: "text-green-600 dark:text-green-300",
    icon: "text-green-500",
  },
} as const;

const STATUS_OPTIONS = [
  {
    value: "todo",
    label: "Todo",
    variant: "default",
    icon: CircleDashed,
    description: "Task has not been started yet",
  },
  {
    value: "inprogress",
    label: "In Progress",
    variant: "inprogress",
    icon: Timer,
    description: "Task is currently being worked on",
  },
  {
    value: "pending",
    label: "Pending",
    variant: "pending",
    icon: CircleEllipsis,
    description: "Task is waiting for something",
  },
  {
    value: "success",
    label: "Success",
    variant: "success",
    icon: CheckCircle2,
    description: "Task has been completed",
  },
] as const;

type StatusVariant = (typeof STATUS_OPTIONS)[number]["variant"] | "destructive";

const STATUS_MAP = STATUS_OPTIONS.reduce(
  (acc, cur) => {
    acc[cur.value] = cur;
    return acc;
  },
  {} as Record<
    string,
    {
      value: string;
      label: string;
      variant: StatusVariant;
      icon: LucideIcon;
      description: string;
    }
  >
);

const StatusBadgeSelect = ({
  status,
  onChange,
  className,
}: {
  status: string;
  onChange: (status: string) => void;
  className?: string;
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const current = STATUS_MAP[status] || {
    label: status,
    variant: "destructive" as StatusVariant,
    icon: CircleDashed,
    description: "Unknown status",
  };

  const IconComponent = current.icon;
  const statusStyle =
    STATUS_STYLES[current.value as keyof typeof STATUS_STYLES] ||
    STATUS_STYLES.todo;

  return (
    <div>
      <DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
        <HoverCard>
          <HoverCardTrigger asChild>
            <DropdownMenuTrigger className="border-0 ring-0 " asChild>
              <span
                className={cn(
                  "cursor-pointer appearance-none border-none inline-flex items-center justify-center rounded-full p-2 transition-colors",
                  statusStyle.background,
                  statusStyle.hover,
                  className
                )}
                tabIndex={0}
              >
                <IconComponent className={cn("size-5", statusStyle.icon)} />
              </span>
            </DropdownMenuTrigger>
          </HoverCardTrigger>
          <HoverCardContent className="w-auto p-3" align="center" side="top">
            <div className="flex flex-col gap-2">
              <div className={cn("flex items-center gap-2", statusStyle.text)}>
                <Badge
                  variant={current.variant}
                  className={cn(
                    "flex items-center gap-1.5 px-2 py-1",
                    statusStyle.background,
                    statusStyle.text
                  )}
                >
                  <IconComponent className="size-4" />

                  {current.label}
                </Badge>
              </div>
              <p className={cn("text-sm")}>{current.description}</p>
            </div>
          </HoverCardContent>
        </HoverCard>
        <DropdownMenuContent
          side="right"
          className="z-50 min-w-32 grid rounded-md border bg-popover p-1.5 gap-y-2 text-popover-foreground shadow-md"
        >
          {STATUS_OPTIONS.map((option) => {
            const OptionIcon = option.icon;
            const optionStyle =
              STATUS_STYLES[option.value as keyof typeof STATUS_STYLES];
            return (
              <DropdownMenuItem
                key={option.value}
                onSelect={() => onChange(option.value)}
                className={cn(
                  "cursor-pointer px-2 py-1.5 rounded-sm text-xs flex items-center gap-2 outline-none",
                  optionStyle.background,
                  optionStyle.hover,
                  status === option.value ? "font-medium" : ""
                )}
              >
                <div className="flex items-center gap-1.5">
                  <OptionIcon className={cn("size-3.5", optionStyle.icon)} />
                  <span className={optionStyle.text}>{option.label}</span>
                </div>
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export { StatusBadgeSelect };
