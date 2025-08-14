import React, { useState } from 'react';
import {
  Card, CardContent, Typography, Stack, Collapse,
  Checkbox, Button, Chip, Tooltip, Box
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddTaskIcon from '@mui/icons-material/AddTask';
import { useDispatch } from 'react-redux';
import { toggleTask } from '../features/tasksSlice';
import TaskCreateForm from './TaskCreateForm';

const TaskListCard = ({ taskList }) => {
  const dispatch = useDispatch();
  const [expanded, setExpanded] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);

  const handleToggle = (taskId) => dispatch(toggleTask(taskId));

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 4, p: 2, mb: 2 }}>
      <CardContent onClick={() => setExpanded(!expanded)} sx={{ cursor: 'pointer' }}>
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="h6">{taskList.cardtitle}</Typography>
          <ExpandMoreIcon />
        </Stack>
        <Typography variant="body2" color="text.secondary">
          Due: {taskList.date}
        </Typography>
        <Typography variant="caption">{taskList.description}</Typography>
        {taskList.createdAt && (
          <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
            Created: {new Date(taskList.createdAt).toLocaleString()}
          </Typography>
        )}
      </CardContent>

      <Collapse in={expanded}>
        <CardContent>
          {taskList.tasks && taskList.tasks.length > 0 ? (
            taskList.tasks.map((task) => (
              <Stack key={task.id} direction="row" spacing={1} alignItems="center" mb={1}>
                <Checkbox checked={task.completed} onChange={() => handleToggle(task.id)} />
                <Typography
                  sx={{ textDecoration: task.completed ? 'line-through' : 'none' }}
                >
                  {task.title}
                </Typography>
                <Tooltip title={`Created: ${task.createdAt}\nCompleted: ${task.completedAt || '-'}`}>
                  <Chip label={task.priority} size="small" color="primary" />
                </Tooltip>
              </Stack>
            ))
          ) : (
            <Box textAlign="center" py={2}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                No tasks in this card
              </Typography>
              <Button
                variant="contained"
                size="small"
                startIcon={<AddTaskIcon />}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowTaskForm(true);
                }}
              >
                Add Task
              </Button>
            </Box>
          )}
        </CardContent>
      </Collapse>
      
      {showTaskForm && (
        <TaskCreateForm 
          onClose={() => setShowTaskForm(false)}
          taskListId={taskList.id}
        />
      )}
    </Card>
  );
};

export default TaskListCard;
