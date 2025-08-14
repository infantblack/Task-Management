import React from 'react';
import TaskList from './components/TaskList';
import { useSelector } from 'react-redux';

function App() {
  // Get task lists from Redux store
  const taskLists = useSelector(state => state.tasks);
  
  return (
    <TaskList taskLists={taskLists} />
  );
}

export default App;
