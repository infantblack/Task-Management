import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, MenuItem, Slide, CircularProgress,
  FormControlLabel, Switch, FormGroup, Divider, Typography
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../features/tasksSlice';

const priorities = ['Critical', 'High', 'Medium', 'Low'];

const TaskCreateForm = ({ onClose, taskListId }) => {
  const dispatch = useDispatch();
  const taskLists = useSelector(state => state.tasks);
  
  // If taskListId is provided, find that task list to get its date
  const taskList = taskListId ? taskLists.find(list => list.id === taskListId) : null;
  
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [date, setDate] = useState(taskList ? taskList.date : new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState(new Date(Date.now() + 3 * 3600000).toTimeString().slice(0, 5));
  const [priority, setPriority] = useState('');
  const [useTaskCard, setUseTaskCard] = useState(taskListId ? true : false);
  const [cardTitle, setCardTitle] = useState('');
  const [cardDesc, setCardDesc] = useState('');
  const [saving, setSaving] = useState(false);

  // Update date if taskList changes
  useEffect(() => {
    if (taskList) {
      setDate(taskList.date);
      setUseTaskCard(true); // If we're adding to an existing card, this should be true
      if (taskList.title) {
        setCardTitle(taskList.title);
      }
      if (taskList.description) {
        setCardDesc(taskList.description);
      }
    }
  }, [taskList]);

  const handleSave = () => {
    if (!title || !priority) return alert('Task title and priority are required.');
    if (useTaskCard && !taskListId && !cardTitle) return alert('Task card title is required when creating a card.');

    setSaving(true);
    setTimeout(() => {
      dispatch(addTask({
        title,
        description: desc,
        date,
        time,
        priority,
        createdAt: new Date().toISOString(),
        completed: false,
        completedAt: null,
        taskListId, // Pass the taskListId if provided
        createCard: useTaskCard, // Whether to create a titled task card or not
        cardTitle: useTaskCard && !taskListId ? cardTitle : undefined, // Only pass if creating a new card
        cardDescription: useTaskCard && !taskListId ? cardDesc : undefined // Only pass if creating a new card
      }));
      setSaving(false);
      onClose();
    }, 1000); // simulate animation delay
  };

  return (
    <Dialog open onClose={onClose} TransitionComponent={Slide}>
      <DialogTitle>Create New Task</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth label="Task Title" value={title}
          onChange={e => setTitle(e.target.value)} required sx={{ mb: 2 }}
        />
        <TextField
          fullWidth label="Description" value={desc}
          onChange={e => setDesc(e.target.value)} multiline rows={3} sx={{ mb: 2 }}
        />
        <TextField
          type="date" fullWidth label="Due Date"
          value={date} onChange={e => setDate(e.target.value)} sx={{ mb: 2 }}
        />
        <TextField
          type="time" fullWidth label="Time"
          value={time} onChange={e => setTime(e.target.value)} sx={{ mb: 2 }}
        />
        <TextField
          select fullWidth label="Priority" required value={priority}
          onChange={e => setPriority(e.target.value)} sx={{ mb: 2 }}
        >
          {priorities.map(p => (
            <MenuItem key={p} value={p}>{p}</MenuItem>
          ))}
        </TextField>
        
        {!taskListId && (
          <FormGroup>
            <FormControlLabel 
              control={
                <Switch 
                  checked={useTaskCard} 
                  onChange={(e) => setUseTaskCard(e.target.checked)} 
                />
              } 
              label="Create task card" 
            />
          </FormGroup>
        )}
        
        {useTaskCard && !taskListId && (
          <>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle1" gutterBottom>
              Task Card Details
            </Typography>
            <TextField
              fullWidth label="Card Title" value={cardTitle}
              onChange={e => setCardTitle(e.target.value)} required sx={{ mb: 2 }}
            />
            <TextField
              fullWidth label="Card Description" value={cardDesc}
              onChange={e => setCardDesc(e.target.value)} multiline rows={2} sx={{ mb: 2 }}
            />
          </>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          startIcon={saving ? <CircularProgress size={20} /> : null}
        >
          {saving ? 'Saving...' : 'Save Task'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskCreateForm;
