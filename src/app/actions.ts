"use server";

import { suggestRelatedTasks } from '@/ai/flows/suggest-related-tasks';

export async function getSuggestedTasks(currentTasks: string[]) {
  if (currentTasks.length === 0) {
    return { success: true, suggestions: [] };
  }
  
  try {
    const result = await suggestRelatedTasks({ taskList: currentTasks });
    return { success: true, suggestions: result.suggestedTasks };
  } catch (error) {
    console.error('Error fetching task suggestions:', error);
    return { success: false, error: 'Failed to get AI suggestions. Please try again later.' };
  }
}
