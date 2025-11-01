import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Avatar,
  AvatarGroup,
  IconButton,
  Box,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { 
  Edit, 
  Delete, 
  CalendarToday, 
  MoreVert,
  PlayArrow,
  CheckCircle,
  Undo,
  Flag,
} from '@mui/icons-material';
import type { Task } from '../types';
import { format, isAfter, isBefore } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange?: (id: string, status: Task['status']) => void;
}

const priorityColors = {
  low: 'success',
  medium: 'warning',
  high: 'error',
} as const;

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleStatusChange = (newStatus: Task['status']) => {
    if (onStatusChange) {
      onStatusChange(task.id, newStatus);
    }
    handleMenuClose();
  };

  const isOverdue = task.dueDate && isBefore(new Date(task.dueDate), new Date()) && task.status !== 'done';
  const isDueSoon = task.dueDate && isAfter(new Date(task.dueDate), new Date()) && 
                   isBefore(new Date(task.dueDate), new Date(Date.now() + 24 * 60 * 60 * 1000));

  return (
    <Card 
      sx={{ 
        mb: 2, 
        cursor: 'pointer',
        border: isOverdue ? '2px solid' : '1px solid',
        borderColor: isOverdue ? 'error.main' : 'divider',
        transition: 'all 0.3s ease',
        transform: 'translateY(0)',
        '&:hover': {
          boxShadow: 6,
          transform: 'translateY(-4px)',
        }
      }} 
      onClick={() => onEdit(task)}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          <Box flex={1}>
            <Typography variant="h6" component="h3" gutterBottom>
              {task.title}
              {isOverdue && <Flag color="error" sx={{ ml: 1, fontSize: 16 }} />}
              {isDueSoon && <Flag color="warning" sx={{ ml: 1, fontSize: 16 }} />}
            </Typography>
          </Box>
          <Box>
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); onEdit(task); }}>
              <Edit fontSize="small" />
            </IconButton>
            <IconButton size="small" onClick={handleMenuClick}>
              <MoreVert fontSize="small" />
            </IconButton>
          </Box>
        </Box>
        
        {task.description && (
          <Typography variant="body2" color="text.secondary" gutterBottom>
            {task.description}
          </Typography>
        )}
        
        <Box display="flex" gap={1} mb={2} flexWrap="wrap">
          <Chip
            label={task.priority}
            color={priorityColors[task.priority]}
            size="small"
            sx={{ animation: 'fadeIn 0.5s ease' }}
          />
          <Chip
            label={task.status}
            variant="outlined"
            size="small"
            sx={{ animation: 'fadeIn 0.6s ease' }}
          />
          {task.labels.map((label, index) => (
            <Chip 
              key={label} 
              label={label} 
              size="small" 
              variant="outlined"
              sx={{ animation: `fadeIn ${0.7 + index * 0.1}s ease` }}
            />
          ))}
        </Box>
        
        <Box display="flex" justifyContent="space-between" alignItems="center">
          {task.dueDate && (
            <Box display="flex" alignItems="center" gap={0.5}>
              <CalendarToday 
                fontSize="small" 
                color={isOverdue ? 'error' : isDueSoon ? 'warning' : 'action'} 
              />
              <Typography 
                variant="caption" 
                color={isOverdue ? 'error' : isDueSoon ? 'warning.main' : 'text.secondary'}
              >
                {format(new Date(task.dueDate), 'MMM dd, yyyy')}
              </Typography>
            </Box>
          )}
          
          {task.assignees.length > 0 && (
            <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 24, height: 24 } }}>
              {task.assignees.map((assigneeId) => (
                <Avatar key={assigneeId} sx={{ fontSize: '0.75rem' }}>
                  {assigneeId.toUpperCase()}
                </Avatar>
              ))}
            </AvatarGroup>
          )}
        </Box>
      </CardContent>
      
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        onClick={(e) => e.stopPropagation()}
        sx={{
          '& .MuiPaper-root': {
            animation: 'slideIn 0.2s ease',
          }
        }}
      >
        {task.status !== 'in-progress' && (
          <MenuItem onClick={() => handleStatusChange('in-progress')}>
            <ListItemIcon>
              <PlayArrow fontSize="small" />
            </ListItemIcon>
            <ListItemText>Start Progress</ListItemText>
          </MenuItem>
        )}
        {task.status !== 'done' && (
          <MenuItem onClick={() => handleStatusChange('done')}>
            <ListItemIcon>
              <CheckCircle fontSize="small" />
            </ListItemIcon>
            <ListItemText>Mark Complete</ListItemText>
          </MenuItem>
        )}
        {task.status !== 'todo' && (
          <MenuItem onClick={() => handleStatusChange('todo')}>
            <ListItemIcon>
              <Undo fontSize="small" />
            </ListItemIcon>
            <ListItemText>Move to Todo</ListItemText>
          </MenuItem>
        )}
        <MenuItem onClick={(e) => { e.stopPropagation(); onDelete(task.id); handleMenuClose(); }}>
          <ListItemIcon>
            <Delete fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
    </Card>
  );
};