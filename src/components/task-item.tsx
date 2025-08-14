"use client";

import React from 'react';
import type { Task } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { GripVertical, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnter: (e: React.DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnd: (e: React.DragEvent<HTMLDivElement>) => void;
  isDragging: boolean;
}

export function TaskItem({
  task,
  onToggleComplete,
  onDelete,
  onDragStart,
  onDragEnter,
  onDragEnd,
  isDragging,
}: TaskItemProps) {
  return (
    <Card
      draggable
      onDragStart={(e) => onDragStart(e, task.id)}
      onDragEnter={(e) => onDragEnter(e, task.id)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => e.preventDefault()}
      className={cn(
        "mb-2 transition-all duration-300 ease-in-out cursor-grab active:cursor-grabbing",
        task.completed ? "bg-card/50" : "bg-card",
        isDragging ? "opacity-50 ring-2 ring-primary scale-105" : "opacity-100 ring-0 scale-100"
      )}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <GripVertical className="h-5 w-5 text-muted-foreground shrink-0" />
        <Checkbox
          id={`task-${task.id}`}
          checked={task.completed}
          onCheckedChange={() => onToggleComplete(task.id)}
          className="h-6 w-6"
        />
        <div className="flex-grow">
          <label
            htmlFor={`task-${task.id}`}
            className={cn(
              "font-medium font-body transition-colors",
              task.completed ? "line-through text-muted-foreground" : "text-foreground"
            )}
          >
            {task.title}
          </label>
          {task.description && (
            <p className={cn(
              "text-sm transition-colors",
              task.completed ? "line-through text-muted-foreground/80" : "text-muted-foreground"
            )}>
              {task.description}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(task.id)}
          className="text-muted-foreground hover:text-destructive shrink-0"
          aria-label={`Delete task: ${task.title}`}
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </CardContent>
    </Card>
  );
}
