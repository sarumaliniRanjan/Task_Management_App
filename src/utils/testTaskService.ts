import { taskService } from '../api/taskService';

export const testTaskService = async () => {
  try {
    console.log('Testing task service...');
    const tasks = await taskService.getTasks();
    console.log('Tasks loaded successfully:', tasks);
    return tasks;
  } catch (error) {
    console.error('Error loading tasks:', error);
    throw error;
  }
};