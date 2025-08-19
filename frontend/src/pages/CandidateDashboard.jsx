import React, { useEffect, useState } from 'react';
import { Typography, Paper, Box, Chip, Divider, IconButton, Snackbar, Alert } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import api from '../api/api';

export default function CandidateDashboard() {
  const [apps, setApps] = useState([]);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const fetch = async () => {
    try {
      const res = await api.get('/applications/me');
      setApps(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to withdraw this application?")) {
      try {
        await api.delete(`/applications/${id}`);
        setApps(apps.filter((a) => a._id !== id));
        setSnackbar({ open: true, message: 'Application withdrawn successfully!', severity: 'success' });
      } catch (err) {
        console.error(err);
        setSnackbar({ open: true, message: 'Failed to delete application.', severity: 'error' });
      }
    }
  };

  const handleClose = () => setSnackbar({ ...snackbar, open: false });

  const columns = [
    { label: 'Job Title', flex: 3 },
    { label: 'Applied On', flex: 2 },
    { label: 'Status', flex: 1.5 },
    { label: 'Action', flex: 1 },
  ];

  return (
    <Box sx={{ p: { xs: 1, sm: 3 } }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>
        My Applications
      </Typography>

      <Divider sx={{ mb: 2 }} />

      {/* Table Header */}
      <Box sx={{ display: 'flex', mb: 1, px: { xs: 1, sm: 2 } }}>
        {columns.map((col, idx) => (
          <Box key={idx} sx={{ flex: col.flex, textAlign: 'center' }}>
            <Typography fontWeight="bold">{col.label}</Typography>
          </Box>
        ))}
      </Box>

      {/* Applications */}
      {apps.map((a) => (
        <Paper
          key={a._id}
          sx={{
            mb: 2,
            p: 2,
            borderRadius: 3,
            backdropFilter: 'blur(10px)',
            background: 'rgba(255, 255, 255, 0.15)',
            boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            transition: 'transform 0.2s',
            '&:hover': { transform: 'scale(1.02)' },
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
            <Box sx={{ flex: 3, textAlign: 'center' }}>
              <Typography>{a.jobId?.title || 'N/A'}</Typography>
            </Box>
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              <Typography>
                {a.appliedAt ? new Date(a.appliedAt).toLocaleDateString() : 'N/A'}
              </Typography>
            </Box>
            <Box sx={{ flex: 1.5, textAlign: 'center' }}>
              <Chip
                label={a.status || 'N/A'}
                color={
                  a.status?.toLowerCase() === 'applied'
                    ? 'default'
                    : a.status?.toLowerCase() === 'shortlisted'
                      ? 'primary'
                      : a.status?.toLowerCase() === 'rejected'
                        ? 'error'
                        : a.status?.toLowerCase() === 'hired'
                          ? 'success'
                          : 'default'
                }
              />
            </Box>
            <Box sx={{ flex: 1, textAlign: 'center' }}>
              <IconButton color="error" onClick={() => handleDelete(a._id)}>
                <DeleteIcon />
              </IconButton>
            </Box>
          </Box>
        </Paper>
      ))}

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleClose} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
