import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import { taskService } from '../api/taskService';
import type { Task } from '../types';

export const TaskTest: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const fetchedTasks = await taskService.getTasks();
      setTasks(fetchedTasks);
      console.log('Direct service call successful:', fetchedTasks);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      console.error('Direct service call failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <Box p={2}>
      <Typography variant="h6">Task Service Test</Typography>
      <Button onClick={loadTasks} disabled={loading}>
        {loading ? 'Loading...' : 'Reload Tasks'}
      </Button>
      
      {error && (
        <Typography color="error">Error: {error}</Typography>
      )}
      
      <Typography>Tasks loaded: {tasks.length}</Typography>
      {tasks.map(task => (
        <Typography key={task.id} variant="body2">
          - {task.title} ({task.status})
        </Typography>
      ))}
    </Box>
  );
};