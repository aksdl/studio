"use client";

import React, { useState, useTransition } from 'react';
import type { Task } from '@/lib/types';
import { getSuggestedTasks } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2, Plus } from 'lucide-react';

interface TaskSuggestionsProps {
  tasks: Task[];
  onAddTask: (title: string, description: string) => void;
}

export function TaskSuggestions({ tasks, onAddTask }: TaskSuggestionsProps) {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleGetSuggestions = () => {
    startTransition(async () => {
      const taskTitles = tasks.filter(t => !t.completed).map(t => t.title);
      const result = await getSuggestedTasks(taskTitles);

      if (result.success) {
        setSuggestions(result.suggestions ?? []);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  const handleAddSuggestion = (title: string) => {
    onAddTask(title, "Suggested by AI ✨");
    setSuggestions(prev => prev.filter(s => s !== title));
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          variant="outline" 
          className="w-full sm:w-auto"
          onClick={handleGetSuggestions}
          disabled={tasks.filter(t => !t.completed).length === 0}
        >
          <Wand2 className="mr-2 h-4 w-4" />
          Get AI Suggestions
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>AI Task Suggestions</DialogTitle>
          <DialogDescription>
            Based on your current tasks, here are some ideas. Click the plus to add them to your list.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[10rem]">
          {isPending ? (
            <div className="flex justify-center items-center h-full">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : suggestions.length > 0 ? (
            <ul className="space-y-2">
              {suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-center justify-between gap-2 p-2 rounded-md bg-secondary/50">
                  <span className="text-secondary-foreground">{suggestion}</span>
                  <Button size="icon" variant="ghost" onClick={() => handleAddSuggestion(suggestion)}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex justify-center items-center h-full">
              <p className="text-center text-muted-foreground">No suggestions available. Try adding more tasks!</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
