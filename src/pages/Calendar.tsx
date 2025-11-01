import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Fab,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { TaskModal } from '../components/TaskModal';
import { useTasks, useCreateTask, useUpdateTask } from '../hooks/useTasks';
import type { Task } from '../types';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, isToday } from 'date-fns';

export const Calendar: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [currentDate] = useState(new Date());
  
  const { data: tasks = [], isLoading } = useTasks();
  const createTaskMutation = useCreateTask();
  const updateTaskMutation = useUpdateTask();

  const handleCreateTask = () => {
    setSelectedTask(null);
    setModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setModalOpen(true);
  };



  const handleSaveTask = (taskData: any) => {
    if ('id' in taskData) {
      updateTaskMutation.mutate({ id: taskData.id, updates: taskData.updates });
    } else {
      createTaskMutation.mutate(taskData);
    }
  };

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getTasksForDay = (day: Date) => {
    return tasks.filter(task => 
      task.dueDate && isSameDay(new Date(task.dueDate), day)
    );
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography>Loading calendar...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Calendar - {format(currentDate, 'MMMM yyyy')}
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateTask}
        >
          New Task
        </Button>
      </Box>

      <Paper sx={{ p: 2 }}>
        <Box display="grid" gridTemplateColumns="repeat(7, 1fr)" gap={1}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <Typography key={day} variant="subtitle2" textAlign="center" p={1}>
              {day}
            </Typography>
          ))}
          
          {days.map(day => {
            const dayTasks = getTasksForDay(day);
            return (
              <Paper
                key={day.toISOString()}
                sx={{
                  minHeight: 100,
                  p: 1,
                  backgroundColor: isToday(day) ? 'primary.light' : 'background.paper',
                  opacity: isToday(day) ? 0.8 : 1,
                }}
              >
                <Typography variant="body2" fontWeight={isToday(day) ? 'bold' : 'normal'}>
                  {format(day, 'd')}
                </Typography>
                {dayTasks.map(task => (
                  <Box
                    key={task.id}
                    sx={{
                      backgroundColor: task.priority === 'high' ? 'error.light' : 
                                     task.priority === 'medium' ? 'warning.light' : 'success.light',
                      p: 0.5,
                      mt: 0.5,
                      borderRadius: 1,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: 2
                      }
                    }}
                    onClick={() => handleEditTask(task)}
                  >
                    <Typography variant="caption" display="block">
                      {task.title}
                    </Typography>
                  </Box>
                ))}
              </Paper>
            );
          })}
        </Box>
      </Paper>

      <Fab
        color="primary"
        aria-label="add"
        sx={{ position: 'fixed', bottom: 16, right: 16 }}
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