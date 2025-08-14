import React, { useState } from 'react';
import { Container, Typography, Button, Box, Stack, Card, CardContent } from '@mui/material';
import TaskListCard from './TaskListCard';
import TaskCreateForm from './TaskCreateForm';
import TaskCardForm from './TaskCardForm';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AddCardIcon from '@mui/icons-material/AddCard';
import AddTaskIcon from '@mui/icons-material/AddTask';

const TaskList = ({ taskLists }) => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const currentDate = new Date().toLocaleString();

  // Group tasks by date
  const tasksByDate = {};
  
  // Process all task lists
  taskLists.forEach(list => {
    // If the list has a title, it's a proper task card
    if (list.title) {
      // Just use it as is
      if (!tasksByDate[list.date]) {
        tasksByDate[list.date] = [];
      }
      tasksByDate[list.date].push(list);
    } 
    // If the list has no title but has tasks, we need to group them by date
    else if (list.tasks && list.tasks.length > 0) {
      list.tasks.forEach(task => {
        if (!tasksByDate[task.date]) {
          tasksByDate[task.date] = [];
        }
        
        // Check if there's already a task list for this date without a title
        let dateList = tasksByDate[task.date].find(l => !l.title);
        
        if (!dateList) {
          // Create a new list for this date
          dateList = {
            id: Date.now() + Math.random(),
            date: task.date,
            tasks: []
          };
          tasksByDate[task.date].push(dateList);
        }
        
        // Add the task to the appropriate list
        dateList.tasks.push(task);
      });
    }
  });

  // Get all dates and sort them
  const dates = Object.keys(tasksByDate).sort();

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">
          <CalendarTodayIcon fontSize="small" sx={{ mr: 1 }} />
          {currentDate}
        </Typography>
        <Stack direction="row" spacing={2}>
          <Button 
            variant="outlined" 
            startIcon={<AddCardIcon />}
            onClick={() => setShowCardForm(true)}
          >
            Create Card
          </Button>
          <Button 
            variant="contained" 
            startIcon={<AddTaskIcon />}
            onClick={() => setShowTaskForm(true)}
          >
            Create Task
          </Button>
        </Stack>
      </Box>

      {dates.length > 0 ? (
        dates.map(date => (
          <Box key={date} mb={4}>
            <Typography variant="h6" gutterBottom>Due: {date}</Typography>
            
            {/* Display task cards for this date */}
            {tasksByDate[date].map(list => {
              if (list.title) {
                // If it has a title, use TaskListCard
                return <TaskListCard key={list.id} taskList={list} />;
              } else {
                // If no title, render tasks directly
                return (
                  <Card key={list.id} sx={{ borderRadius: 3, boxShadow: 2, p: 2, mb: 2 }}>
                    <CardContent>
                      <Typography variant="subtitle1" gutterBottom>
                        Tasks for {date}
                      </Typography>
                      {list.tasks.map(task => (
                        <TaskListCard 
                          key={task.id} 
                          taskList={{
                            id: list.id,
                            title: task.title,
                            date: task.date,
                            description: task.description,
                            createdAt: task.createdAt,
                            tasks: [task]
                          }} 
                        />
                      ))}
                    </CardContent>
                  </Card>
                );
              }
            })}
          </Box>
        ))
      ) : (
        <Box textAlign="center" py={5}>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No tasks available
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddTaskIcon />}
            onClick={() => setShowTaskForm(true)}
          >
            Create Task
          </Button>
        </Box>
      )}

      {showTaskForm && <TaskCreateForm onClose={() => setShowTaskForm(false)} />}
      {showCardForm && <TaskCardForm onClose={() => setShowCardForm(false)} />}
    </Container>
  );
};

export default TaskList;
