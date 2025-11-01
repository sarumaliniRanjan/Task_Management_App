import type { User, Task, Board } from '../types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Alex', email: 'alex@example.com' },
  { id: 'u2', name: 'Maya', email: 'maya@example.com' },
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Design login page',
    description: 'Create mockups and handoff assets',
    dueDate: '2025-11-15T10:00:00.000Z',
    createdAt: '2025-11-01T08:00:00.000Z',
    priority: 'high',
    status: 'todo',
    assignees: ['u1'],
    labels: ['ui', 'urgent'],
  },
  {
    id: 't2',
    title: 'Implement authentication',
    description: 'Set up JWT authentication flow',
    dueDate: '2025-11-20T15:00:00.000Z',
    createdAt: '2025-11-01T09:00:00.000Z',
    priority: 'medium',
    status: 'in-progress',
    assignees: ['u2'],
    labels: ['backend'],
  },
  {
    id: 't3',
    title: 'Write unit tests',
    description: 'Add test coverage for components',
    createdAt: '2025-11-01T10:00:00.000Z',
    priority: 'low',
    status: 'done',
    assignees: ['u1', 'u2'],
    labels: ['testing'],
  },
  {
    id: 't4',
    title: 'Setup CI/CD pipeline',
    description: 'Configure GitHub Actions for deployment',
    dueDate: '2025-11-10T12:00:00.000Z',
    createdAt: '2025-11-01T11:00:00.000Z',
    priority: 'high',
    status: 'todo',
    assignees: ['u1'],
    labels: ['devops', 'urgent'],
  },
  {
    id: 't5',
    title: 'Database optimization',
    description: 'Optimize queries and add indexes',
    dueDate: '2025-11-25T16:00:00.000Z',
    createdAt: '2025-11-01T12:00:00.000Z',
    priority: 'medium',
    status: 'todo',
    assignees: ['u2'],
    labels: ['backend', 'performance'],
  },
];

export const mockBoards: Board[] = [
  { id: 'b1', name: 'Project Alpha', columns: ['todo', 'in-progress', 'done'] },
];