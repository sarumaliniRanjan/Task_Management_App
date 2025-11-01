export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  createdAt: string;
  updatedAt?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'in-progress' | 'done';
  boardId?: string;
  listId?: string;
  assignees: string[];
  labels: string[];
  subtasks?: { id: string; title: string; done: boolean }[];
  comments?: { id: string; authorId: string; text: string; createdAt: string }[];
  attachments?: { id: string; name: string; url: string }[];
  recurrenceRule?: string | null;
}

export interface Board {
  id: string;
  name: string;
  columns: string[];
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}