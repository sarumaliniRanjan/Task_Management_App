import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Chip,
} from '@mui/material';
import {
  Assignment,
  TrendingUp,
  Schedule,
  CheckCircle,
  Flag,
} from '@mui/icons-material';
import { useTasks } from '../hooks/useTasks';

export const Analytics: React.FC = () => {
  const { data: tasks = [] } = useTasks();

  const analytics = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'done').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    overdue: tasks.filter(t => 
      t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'done'
    ).length,
    highPriority: tasks.filter(t => t.priority === 'high').length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter(t => t.status === 'done').length / tasks.length) * 100) : 0
  };

  return (
    <Box sx={{ animation: 'fadeIn 0.6s ease' }}>
      <Typography variant="h4" component="h1" mb={4}>
        Analytics Dashboard
      </Typography>

      <Box display="flex" flexDirection="column" gap={3}>
        <Box display="flex" gap={3} sx={{ flexDirection: { xs: 'column', md: 'row' } }}>
          <Card sx={{ 
            flex: 1,
            transition: 'transform 0.2s ease',
            '&:hover': { transform: 'scale(1.02)' },
            animation: 'slideUp 0.6s ease'
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Assignment color="primary" fontSize="large" />
                <Box>
                  <Typography variant="h4" color="primary">
                    {analytics.total}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Tasks
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ 
            flex: 1,
            transition: 'transform 0.2s ease',
            '&:hover': { transform: 'scale(1.02)' },
            animation: 'slideUp 0.7s ease'
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2} mb={2}>
                <CheckCircle color="success" fontSize="large" />
                <Box>
                  <Typography variant="h4" color="success.main">
                    {analytics.completed}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Completed
                  </Typography>
                </Box>
              </Box>
              <LinearProgress 
                variant="determinate" 
                value={analytics.completionRate} 
                sx={{ height: 8, borderRadius: 4 }}
              />
              <Typography variant="caption" color="text.secondary">
                {analytics.completionRate}% completion rate
              </Typography>
            </CardContent>
          </Card>
        </Box>

        <Box display="flex" gap={3} sx={{ flexDirection: { xs: 'column', md: 'row' } }}>
          <Card sx={{ 
            flex: 1,
            transition: 'transform 0.2s ease',
            '&:hover': { transform: 'scale(1.02)' },
            animation: 'slideUp 0.8s ease'
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <TrendingUp color="warning" fontSize="large" />
                <Box>
                  <Typography variant="h4" color="warning.main">
                    {analytics.inProgress}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    In Progress
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ 
            flex: 1,
            transition: 'transform 0.2s ease',
            '&:hover': { transform: 'scale(1.02)' },
            animation: 'slideUp 0.9s ease'
          }}>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Schedule color="error" fontSize="large" />
                <Box>
                  <Typography variant="h4" color="error.main">
                    {analytics.overdue}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Overdue
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Card sx={{ 
          transition: 'transform 0.2s ease',
          '&:hover': { transform: 'scale(1.01)' },
          animation: 'slideUp 1s ease'
        }}>
          <CardContent>
            <Typography variant="h6" mb={3}>
              Priority Distribution
            </Typography>
            <Box display="flex" gap={2} flexWrap="wrap">
              <Chip 
                icon={<Flag />}
                label={`High Priority: ${tasks.filter(t => t.priority === 'high').length}`}
                color="error"
                sx={{ animation: 'fadeIn 1.1s ease' }}
              />
              <Chip 
                icon={<Flag />}
                label={`Medium Priority: ${tasks.filter(t => t.priority === 'medium').length}`}
                color="warning"
                sx={{ animation: 'fadeIn 1.2s ease' }}
              />
              <Chip 
                icon={<Flag />}
                label={`Low Priority: ${tasks.filter(t => t.priority === 'low').length}`}
                color="success"
                sx={{ animation: 'fadeIn 1.3s ease' }}
              />
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};