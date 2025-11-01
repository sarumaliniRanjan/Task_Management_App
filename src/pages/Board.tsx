import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import type { DropResult } from 'react-beautiful-dnd';
import {
  Box,
  Typography,
  Paper,
  Button,
  Fab,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { TaskCard } from '../components/TaskCard';
import { TaskModal } from '../components/TaskModal';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import type { Task } from '../types';

const columns = [
  { id: 'todo', title: 'To Do', color: 'primary.main' },
  { id: 'in-progress', title: 'In Progress', color: 'warning.main' },
  { id: 'done', title: 'Done', color: 'success.main' },
];

export const Board: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  
  const { data: tasks = [], isLoading } = useTasks();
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

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const task = tasks.find(t => t.id === draggableId);
    if (task && destination.droppableId !== source.droppableId) {
      updateTaskMutation.mutate({
        id: task.id,
        updates: { status: destination.droppableId as Task['status'] }
      });
    }
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <Typography>Loading board...</Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Kanban Board
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleCreateTask}
        >
          New Task
        </Button>
      </Box>

      <DragDropContext onDragEnd={onDragEnd}>
        <Box display="flex" gap={2} sx={{ overflowX: 'auto', pb: 2 }}>
          {columns.map((column) => {
            const columnTasks = getTasksByStatus(column.id);
            
            return (
              <Paper
                key={column.id}
                sx={{
                  minWidth: 300,
                  maxWidth: 300,
                  p: 2,
                  backgroundColor: 'background.paper',
                }}
              >
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{ color: column.color, fontWeight: 600 }}
                >
                  {column.title} ({columnTasks.length})
                </Typography>
                
                <Droppable droppableId={column.id}>
                  {(provided, snapshot) => (
                    <Box
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      sx={{
                        minHeight: 400,
                        backgroundColor: snapshot.isDraggingOver
                          ? 'action.hover'
                          : 'transparent',
                        borderRadius: 1,
                        p: 1,
                      }}
                    >
                      {columnTasks.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <Box
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              sx={{
                                mb: 1,
                                opacity: snapshot.isDragging ? 0.8 : 1,
                                transform: snapshot.isDragging
                                  ? 'rotate(5deg)'
                                  : 'none',
                              }}
                            >
                              <TaskCard
                                task={task}
                                onEdit={handleEditTask}
                                onDelete={handleDeleteTask}
                              />
                            </Box>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </Box>
                  )}
                </Droppable>
              </Paper>
            );
          })}
        </Box>
      </DragDropContext>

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