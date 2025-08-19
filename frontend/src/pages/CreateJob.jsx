import React, { useState } from 'react';
import { Paper, TextField, Button, Typography, Box } from '@mui/material';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';

export default function CreateJob() {
  const [form, setForm] = useState({
    title: '',
    description: '',
    requirements: '',
    location: '',
    employmentType: '',
    salaryRange: ''
  });
  const [err, setErr] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      await api.post('/jobs', form);
      navigate('/admin');
    } catch (error) {
      setErr(error.response?.data?.message || 'Create job failed');
    }
  };

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        p: 2
      }}
    >
      <Paper
        sx={{
          p: 4,
          width: '100%',
          maxWidth: '800px',
          backgroundColor: 'rgba(255, 255, 255, 0.26)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          borderRadius: '12px'
        }}
      >
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
          Create Job Posting
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            '& .MuiTextField-root': { mb: 2.5 }
          }}
        >
          <TextField
            name="title"
            label="Job Title"
            fullWidth
            required
            variant="outlined"
            onChange={handleChange}
          />
          <TextField
            name="location"
            label="Location"
            fullWidth
            variant="outlined"
            onChange={handleChange}
          />
          <TextField
            name="employmentType"
            label="Employment Type"
            fullWidth
            variant="outlined"
            onChange={handleChange}
          />
          <TextField
            name="salaryRange"
            label="Salary Range"
            fullWidth
            variant="outlined"
            onChange={handleChange}
          />
          <TextField
            name="requirements"
            label="Requirements"
            fullWidth
            multiline
            rows={3}
            variant="outlined"
            onChange={handleChange}
          />
          <TextField
            name="description"
            label="Job Description"
            fullWidth
            multiline
            rows={4}
            variant="outlined"
            onChange={handleChange}
            sx={{ mb: 3 }}
          />

          {err && (
            <Typography color="error" sx={{ mb: 2 }}>
              {err}
            </Typography>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              borderRadius: '8px',
              fontSize: '1rem',
              textTransform: 'none',
              boxShadow: 'none',
              '&:hover': {
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
              }
            }}
          >
            Create Job
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}