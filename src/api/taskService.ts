import type { Task } from '../types';
import { mockTasks } from './mockData';

// Mock API service - replace with actual API calls
class TaskService {
  private tasks: Task[] = [...mockTasks];

  async getTasks(): Promise<Task[]> {
    return new Promise((resolve) => {
      setTimeout(() => resolve([...this.tasks]), 300);
    });
  }

  async getTask(id: string): Promise<Task | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const task = this.tasks.find(t => t.id === id) || null;
        resolve(task);
      }, 200);
    });
  }

  async createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newTask: Task = {
          ...task,
          id: `t${Date.now()}`,
          createdAt: new Date().toISOString(),
        };
        this.tasks.push(newTask);
        resolve(newTask);
      }, 300);
    });
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) {
          reject(new Error('Task not found'));
          return;
        }
        this.tasks[index] = { ...this.tasks[index], ...updates, updatedAt: new Date().toISOString() };
        resolve(this.tasks[index]);
      }, 300);
    });
  }

  async deleteTask(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const index = this.tasks.findIndex(t => t.id === id);
        if (index === -1) {
          reject(new Error('Task not found'));
          return;
        }
        this.tasks.splice(index, 1);
        resolve();
      }, 300);
    });
  }
}

export const taskService = new TaskService();