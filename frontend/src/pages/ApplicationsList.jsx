import React, { useEffect, useState } from 'react';
import { Paper, Typography, Button, Box, Select, MenuItem, CircularProgress } from '@mui/material';
import api from '../api/api';
import { useParams } from 'react-router-dom';
import { useSnackbar } from 'notistack';

export default function ApplicationsList() {
  const { jobId } = useParams();
  const [apps, setApps] = useState([]);
  const [loadingId, setLoadingId] = useState(null); // track which application is updating
  const { enqueueSnackbar } = useSnackbar();

  const fetch = async () => {
    try {
      const res = await api.get(`/applications/job/${jobId}`);
      setApps(res.data);
    } catch (err) {
      console.error(err);
      enqueueSnackbar('Failed to load applications', { variant: 'error' });
    }
  };

  useEffect(() => {
    fetch();
  }, [jobId]);

  const changeStatus = async (id, status) => {
    setLoadingId(id); // show loading for this application
    try {
      await api.put(`/applications/${id}/status`, { status });
      enqueueSnackbar(`Status updated to ${status}`, { variant: 'success' });
      fetch();
    } catch (err) {
      console.error(err);
      enqueueSnackbar('Failed to update status', { variant: 'error' });
    } finally {
      setLoadingId(null);
    }
  };

  const columns = [
    { label: 'Candidate Name', flex: 2 },
    { label: 'Phone Number', flex: 2 },
    { label: 'Email Id', flex: 2 },
    { label: 'Applied On', flex: 2 },
    { label: 'Status', flex: 2 },
    { label: 'Resume', flex: 1.5 },
  ];

  return (
    <Box sx={{ p: { xs: 1, sm: 3 } }}>
      <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>
        Applications
      </Typography>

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
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              <Typography>{a.userId?.name || 'N/A'}</Typography>
            </Box>
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              <Typography>{a.phone || 'N/A'}</Typography>
            </Box>
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              <Typography>{a.userId?.email || 'N/A'}</Typography>
            </Box>
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              <Typography>{a.appliedAt ? new Date(a.appliedAt).toLocaleDateString() : 'N/A'}</Typography>
            </Box>
            <Box sx={{ flex: 2, textAlign: 'center' }}>
              {loadingId === a._id ? (
                <CircularProgress size={28} />
              ) : (
                <Select
                  value={a.status || 'applied'}
                  onChange={(e) => changeStatus(a._id, e.target.value)}
                  sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.25)',
                    borderRadius: 1,
                    minWidth: '120px',
                  }}
                >
                  <MenuItem value="applied">Applied</MenuItem>
                  <MenuItem value="shortlisted">Shortlisted</MenuItem>
                  <MenuItem value="rejected">Rejected</MenuItem>
                  <MenuItem value="hired">Hired</MenuItem>
                </Select>
              )}
            </Box>
            <Box sx={{ flex: 1.5, textAlign: 'center' }}>
              <Button
                href={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/uploads/${a.resume}`}
                target="_blank"
                variant="contained"
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.25)',
                  color: '#000',
                  textTransform: 'none',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.35)' },
                }}
              >
                View
              </Button>
            </Box>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}
