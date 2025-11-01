import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Button,
  Paper,
  Fab,
  TextField,
  InputAdornment,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  LinearProgress,
  Divider,
} from '@mui/material';
import {
  Add,
  Search,
  Assignment,
  Schedule,
  TrendingUp,
} from '@mui/icons-material';
import { TaskCard } from '../components/TaskCard';
import { TaskModal } from '../components/TaskModal';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import type { Task } from '../types';

export const Dashboard: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  
  const { data: tasks = [], isLoading, error, isError } = useTasks();
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();
  const deleteTaskMutation = useDeleteTask();

  const handleCreateTask = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setModalOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTaskMutation.mutate(id);
    }
  };

  const handleSaveTask = (taskData: any) => {
    if ('id' in taskData) {
      updateTaskMutation.mutate({ id: taskData.id, updates: taskData.updates });
    } else {
      createTaskMutation.mutate(taskData);
    }
  };

  const handleStatusChange = (id: string, status: Task['status']) => {
    updateTaskMutation.mutate({ id, updates: { status } });
  };

  // Filter and search tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           task.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tasks, searchTerm, priorityFilter, statusFilter]);

  const tasksByStatus = {
    todo: filteredTasks.filter(task => task.status === 'todo'),
    'in-progress': filteredTasks.filter(task => task.status === 'in-progress'),
    done: filteredTasks.filter(task => task.status === 'done'),
  };

  // Analytics data
  const analytics = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in-progress').length;
    const overdue = tasks.filter(t => 
      t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done'
    ).length;
    const highPriority = tasks.filter(t => t.priority === 'high').length;
    
    return {
      total,
      completed,
      inProgress,
      overdue,
      highPriority,
      completionRate: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }, [tasks]);

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography>Loading tasks...</Typography>
      </Box>
    );
  }

  if (isError) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography color="error">Error loading tasks: {error?.message}</Typography>
      </Box>
    );
  }

  console.log('Tasks loaded:', tasks);

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Dashboard
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateTask}
        >
          New Task
        </Button>
      </Box>

      {/* Analytics Cards */}
      <Box 
        display="flex" 
        gap={2} 
        mb={3} 
        sx={{ 
          flexDirection: { xs: 'column', sm: 'row' },
          '& > *': {
            animation: 'slideUp 0.6s ease',
            '&:nth-of-type(1)': { animationDelay: '0.1s' },
            '&:nth-of-type(2)': { animationDelay: '0.2s' },
            '&:nth-of-type(3)': { animationDelay: '0.3s' },
          }
        }}
      >
        <Card sx={{ 
          flex: 1,
          transition: 'transform 0.2s ease',
          '&:hover': { transform: 'scale(1.02)' }
        }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <Assignment color="primary" />
              <Typography variant="h6">{analytics.total}</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Total Tasks
            </Typography>
          </CardContent>
        </Card>
        
        <Card sx={{ 
          flex: 1,
          transition: 'transform 0.2s ease',
          '&:hover': { transform: 'scale(1.02)' }
        }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <TrendingUp color="success" />
              <Typography variant="h6">{analytics.completionRate}%</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Completion Rate
            </Typography>
            <LinearProgress 
              variant="determinate" 
              value={analytics.completionRate} 
              sx={{ mt: 1, transition: 'all 0.3s ease' }}
            />
          </CardContent>
        </Card>
        
        <Card sx={{ 
          flex: 1,
          transition: 'transform 0.2s ease',
          '&:hover': { transform: 'scale(1.02)' }
        }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1}>
              <Schedule color="warning" />
              <Typography variant="h6">{analytics.overdue}</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Overdue Tasks
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Search and Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Box display="flex" gap={2} alignItems="center" flexWrap="wrap">
          <TextField
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            size="small"
            sx={{ minWidth: 200 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Priority</InputLabel>
            <Select
              value={priorityFilter}
              label="Priority"
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="high">High</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="low">Low</MenuItem>
            </Select>
          </FormControl>
          
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Status</InputLabel>
            <Select
              value={statusFilter}
              label="Status"
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="all">All</MenuItem>
              <MenuItem value="todo">To Do</MenuItem>
              <MenuItem value="in-progress">In Progress</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
          
          {(searchTerm || priorityFilter !== 'all' || statusFilter !== 'all') && (
            <Chip
              label="Clear Filters"
              onDelete={() => {
                setSearchTerm('');
                setPriorityFilter('all');
                setStatusFilter('all');
              }}
              variant="outlined"
            />
          )}
        </Box>
      </Paper>

      {/* Task Columns */}
      <Box display="flex" gap={3} sx={{ flexDirection: { xs: 'column', md: 'row' } }}>
        <Box flex={1}>
          <Paper sx={{ p: 2, minHeight: 400 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" color="primary">
                To Do ({tasksByStatus.todo.length})
              </Typography>
              <Button
                size="small"
                startIcon={<Add />}
                onClick={() => {
                  setSelectedTask(null);
                  setModalOpen(true);
                }}
              >
                Add
              </Button>
            </Box>
            <Divider sx={{ mb: 2 }} />
            {tasksByStatus.todo.length === 0 ? (
              <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                No tasks to do
              </Typography>
            ) : (
              tasksByStatus.todo.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </Paper>
        </Box>
        
        <Box flex={1}>
          <Paper sx={{ p: 2, minHeight: 400 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" color="warning.main">
                In Progress ({tasksByStatus['in-progress'].length})
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            {tasksByStatus['in-progress'].length === 0 ? (
              <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                No tasks in progress
              </Typography>
            ) : (
              tasksByStatus['in-progress'].map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </Paper>
        </Box>
        
        <Box flex={1}>
          <Paper sx={{ p: 2, minHeight: 400 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" color="success.main">
                Done ({tasksByStatus.done.length})
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />
            {tasksByStatus.done.length === 0 ? (
              <Typography variant="body2" color="text.secondary" textAlign="center" py={4}>
                No completed tasks
              </Typography>
            ) : (
              tasksByStatus.done.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  onStatusChange={handleStatusChange}
                />
              ))
            )}
          </Paper>
        </Box>
      </Box>

      {/* Quick Actions */}
      <Box mt={3}>
        <Typography variant="h6" gutterBottom>
          Quick Actions
        </Typography>
        <Box display="flex" gap={2} flexWrap="wrap">
          <Button
            variant="outlined"
            onClick={() => {
              const highPriorityTasks = tasks.filter(t => t.priority === 'high' && t.status !== 'done');
              console.log('High priority tasks:', highPriorityTasks);
            }}
          >
            View High Priority ({analytics.highPriority})
          </Button>
          <Button
            variant="outlined"
            color="warning"
            onClick={() => {
              const overdueTasks = tasks.filter(t => 
                t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done'
              );
              console.log('Overdue tasks:', overdueTasks);
            }}
          >
            View Overdue ({analytics.overdue})
          </Button>
          <Button
            variant="outlined"
            color="success"
            onClick={() => {
              const completedToday = tasks.filter(t => {
                if (!t.updatedAt || t.status !== 'done') return false;
                const today = new Date().toDateString();
                return new Date(t.updatedAt).toDateString() === today;
              });
              console.log('Completed today:', completedToday);
            }}
          >
            Completed Today
          </Button>
        </Box>
      </Box>

      <Fab
        color="primary"
        aria-label="add"
        sx={{ 
          position: 'fixed', 
          bottom: 16, 
          right: 16,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'scale(1.1) rotate(90deg)',
            boxShadow: 6
          }
        }}
        onClick={handleCreateTask}
      >
        <Add />
      </Fab>

      <TaskModal
        open={modalOpen}
        task={selectedTask}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveTask}
      />
    </Box>
  );
};