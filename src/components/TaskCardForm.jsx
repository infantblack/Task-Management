import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, Slide, CircularProgress
} from '@mui/material';
import { useDispatch } from 'react-redux';
import { createTaskCard } from '../features/tasksSlice';

const TaskCardForm = ({ onClose }) => {
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    if (!title) return alert('Task card title is required.');

    setSaving(true);
    setTimeout(() => {
      dispatch(createTaskCard({
        title,
        description,
        date,
        createdAt: new Date().toISOString(),
        tasks: []
      }));
      setSaving(false);
      onClose();
    }, 1000); // simulate animation delay
  };

  return (
    <Dialog open onClose={onClose} TransitionComponent={Slide}>
      <DialogTitle>Create New Task Card</DialogTitle>
      <DialogContent>
        <TextField
          fullWidth label="Card Title" value={title}
          onChange={e => setTitle(e.target.value)} required sx={{ mb: 2 }}
        />
        <TextField
          fullWidth label="Description" value={description}
          onChange={e => setDescription(e.target.value)} multiline rows={3} sx={{ mb: 2 }}
        />
        <TextField
          type="date" fullWidth label="Date"
          value={date} onChange={e => setDate(e.target.value)} sx={{ mb: 2 }}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={saving}
          startIcon={saving ? <CircularProgress size={20} /> : null}
        >
          {saving ? 'Saving...' : 'Create Card'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskCardForm;