import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/api';
import { Typography, Paper, Box, Button, TextField, Alert } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

export default function JobDetails() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const { user } = useAuth();

  // apply state
  const [file, setFile] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const fetchJob = async () => {
    try {
      const res = await api.get(`/jobs`);
      const found = res.data.find((j) => j._id === id);
      if (found) setJob(found);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [id]);

  const handleApply = async () => {
    setMessage('');
    if (!user) {
      setMessage('Please login as candidate to apply.');
      return;
    }
    if (!phone.trim()) {
      setMessage('Phone number is required.');
      return;
    }
    if (!file) {
      setMessage('Please upload your resume.');
      return;
    }

    try {
      const form = new FormData();
      form.append('jobId', id);
      form.append('resume', file);
      form.append('coverLetter', coverLetter);
      form.append('phone', phone);

      const res = await api.post('/applications', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setMessage('Application submitted successfully.');
      setCoverLetter('');
      setPhone('');
      setFile(null);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Apply failed');
    }
  };

  if (!job) return <Typography>Loading...</Typography>;

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5">{job.title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {job.location} • {job.employmentType}
      </Typography>
      <Typography sx={{ whiteSpace: 'pre-wrap' }}>{job.description}</Typography>

      <Box sx={{ mt: 4 }}>
        <Typography variant="h6">Apply</Typography>

        {message && <Alert sx={{ my: 2 }}>{message}</Alert>}

        <TextField
          label="Phone Number"
          type="tel"
          fullWidth
          value={phone}
          sx={{ my: 2 }}
          onChange={(e) => setPhone(e.target.value)}
        />

        <TextField
          label="Cover letter (optional)"
          multiline
          rows={3}
          fullWidth
          value={coverLetter}
          sx={{ my: 2 }}
          onChange={(e) => setCoverLetter(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <Box sx={{ mt: 2 }}>
          <Button variant="contained" onClick={handleApply}>
            Submit Application
          </Button>
        </Box>
      </Box>
    </Paper>
  );
}
