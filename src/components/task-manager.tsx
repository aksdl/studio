"use client";

import React, { useState, useEffect, useRef } from 'react';
import type { Task } from '@/lib/types';
import { AddTaskForm } from './add-task-form';
import { TaskItem } from './task-item';
import { TaskSuggestions } from './task-suggestions';
import { ListTodo, CheckSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const initialTasks: Task[] = [
  { id: '1', title: 'Set up development environment', description: 'Install Node.js, VS Code, and other necessary tools.', completed: true },
  { id: '2', title: 'Create initial project structure', description: 'Use Next.js CLI to scaffold the app.', completed: true },
  { id: '3', title: 'Build the UI components', description: 'Create components for tasks, forms, etc.', completed: false },
  { id: '4', title: 'Implement state management', description: 'Use React hooks for managing task state.', completed: false },
];


export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedTasks = localStorage.getItem('tasks');
      if (storedTasks) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks(initialTasks);
      }
    } catch (error) {
      console.error("Failed to parse tasks from localStorage", error);
      setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  const dragTaskId = useRef<string | null>(null);
  const dragOverTaskId = useRef<string | null>(null);
  const [_, forceUpdate] = useState({});

  const handleAddTask = (title: string, description: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      completed: false,
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const handleToggleComplete = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };
  
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    dragTaskId.current = id;
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => forceUpdate({}), 0); // Force update to show dragging style
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    dragOverTaskId.current = id;
  };
  
  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    
    const draggedId = dragTaskId.current;
    const overId = dragOverTaskId.current;

    dragTaskId.current = null;
    dragOverTaskId.current = null;
    forceUpdate({}); // Force update to remove dragging style

    if (!draggedId || !overId || draggedId === overId) {
        return;
    }

    const newTasks = [...tasks];
    const dragIndex = newTasks.findIndex(t => t.id === draggedId);
    const dropIndex = newTasks.findIndex(t => t.id === overId);

    if (dragIndex === -1 || dropIndex === -1) return;

    if (newTasks[dragIndex].completed !== newTasks[dropIndex].completed) {
      return;
    }

    const [draggedTask] = newTasks.splice(dragIndex, 1);
    newTasks.splice(dropIndex, 0, draggedTask);

    setTasks(newTasks);
  };

  const activeTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  
  const taskList = (list: Task[]) => (
    <div>
        {list.map(task => (
            <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={handleToggleComplete}
                onDelete={handleDeleteTask}
                onDragStart={handleDragStart}
                onDragEnter={handleDragEnter}
                onDragEnd={handleDragEnd}
                isDragging={dragTaskId.current === task.id}
            />
        ))}
    </div>
  );

  if (!isMounted) {
    return (
        <div className="space-y-8">
            <Card className="mb-8 shadow-lg"><CardContent className="p-6"><div className="w-full h-32 bg-muted animate-pulse rounded-md"></div></CardContent></Card>
            <div className="flex justify-end"><div className="w-48 h-10 bg-muted animate-pulse rounded-md"></div></div>
            <div className="grid gap-8">
                <Card><CardHeader><div className="w-32 h-8 bg-muted animate-pulse rounded-md"></div></CardHeader><CardContent className="space-y-2"><div className="w-full h-16 bg-muted animate-pulse rounded-md"></div><div className="w-full h-16 bg-muted animate-pulse rounded-md"></div></CardContent></Card>
                <Card><CardHeader><div className="w-32 h-8 bg-muted animate-pulse rounded-md"></div></CardHeader><CardContent className="space-y-2"><div className="w-full h-16 bg-muted animate-pulse rounded-md"></div></CardContent></Card>
            </div>
        </div>
    );
  }

  return (
    <div className="space-y-8">
      <AddTaskForm onAddTask={handleAddTask} />
      
      <div className="flex justify-end">
        <TaskSuggestions tasks={tasks} onAddTask={handleAddTask} />
      </div>

      <div className="space-y-8">
        <Card className="shadow-lg overflow-hidden">
          <CardHeader className="bg-muted/30">
            <CardTitle className="flex items-center gap-2 font-headline text-lg">
              <ListTodo className="text-accent"/>
              To-Do <span className="text-sm font-normal text-muted-foreground">({activeTasks.length})</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 md:p-6">
            {activeTasks.length > 0 ? (
                taskList(activeTasks)
            ) : (
              <p className="text-center text-muted-foreground py-8">Nothing to do. All caught up! 🎉</p>
            )}
          </CardContent>
        </Card>
        
        {completedTasks.length > 0 && (
          <Card className="shadow-lg overflow-hidden">
            <CardHeader className="bg-muted/30">
              <CardTitle className="flex items-center gap-2 font-headline text-lg">
                <CheckSquare className="text-primary" />
                Completed <span className="text-sm font-normal text-muted-foreground">({completedTasks.length})</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 md:p-6">
              {taskList(completedTasks)}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
