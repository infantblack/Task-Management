import { createSlice } from '@reduxjs/toolkit';
import dummyData from '../dummy.json';

// Initialize with the dummy data
const initialState = [
  dummyData
];

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    toggleTask: (state, action) => {
      // Find the task in any task list and toggle its completed status
      state.forEach(taskList => {
        const task = taskList.tasks.find(t => t.id === action.payload);
        if (task) {
          task.completed = !task.completed;
          task.completedAt = task.completed ? new Date().toISOString() : null;
        }
      });
    },
    editDescription: (state, action) => {
      const { id, newDescription } = action.payload;
      state.forEach(taskList => {
        const task = taskList.tasks.find(t => t.id === id);
        if (task) task.description = newDescription;
      });
    },
    createTaskCard: (state, action) => {
      // Create a new task card
      const newTaskCard = {
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        date: action.payload.date,
        createdAt: action.payload.createdAt,
        tasks: []
      };
      state.push(newTaskCard);
    },
    addTask: (state, action) => {
      const { taskListId, createCard, cardTitle, cardDescription, ...taskData } = action.payload;
      let taskList;
      
      // If taskListId is provided, find that specific task list
      if (taskListId) {
        taskList = state.find(list => list.id === taskListId);
      } else if (createCard) {
        // Create a new task card with the provided title and description
        const taskDate = taskData.date;
        
        // Check if there's already a task list with this title and date
        taskList = state.find(list => list.date === taskDate && list.title === cardTitle);
        
        // If no matching task list exists, create one
        if (!taskList) {
          taskList = {
            id: Date.now(),
            title: cardTitle || `Tasks for ${taskDate}`,
            date: taskDate,
            description: cardDescription || `Tasks due on ${taskDate}`,
            createdAt: new Date().toISOString(),
            tasks: []
          };
          state.push(taskList);
        }
      } else {
        // Create a task without a titled card
        const taskDate = taskData.date;
        
        // Look for an untitled task list for this date
        taskList = state.find(list => list.date === taskDate && !list.title);
        
        // If no untitled task list exists for this date, create one
        if (!taskList) {
          taskList = {
            id: Date.now(),
            date: taskDate,
            createdAt: new Date().toISOString(),
            tasks: []
          };
          state.push(taskList);
        }
      }
      
      // Add the new task to the appropriate task list
      const newTask = {
        id: Date.now(),
        completedAt: null,
        ...taskData
      };
      
      if (taskList) {
        if (!taskList.tasks) {
          taskList.tasks = [];
        }
        taskList.tasks.push(newTask);
      }
    }
  },
});

export const { toggleTask, editDescription, addTask, createTaskCard } = tasksSlice.actions;
export default tasksSlice.reducer;
