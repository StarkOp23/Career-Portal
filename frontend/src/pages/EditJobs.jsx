import React, { useEffect, useState } from 'react';
import { Paper, TextField, Button, Typography, Box } from '@mui/material';
import api from '../api/api';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditJob() {
    const { id } = useParams();
    const [form, setForm] = useState({ title: '', description: '', requirements: '', location: '', employmentType: '', salaryRange: '' });
    const [err, setErr] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const res = await api.get('/jobs');
                const job = res.data.jobs?.find((j) => j._id === id) || res.data.find((j) => j._id === id);
                if (job) setForm(job);
            } catch (error) {
                console.error(error);
            }
        };
        fetchJob();
    }, [id]);

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErr('');
        try {
            await api.put(`/jobs/${id}`, form);
            navigate('/admin');
        } catch (error) {
            setErr(error.response?.data?.message || 'Update job failed');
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
                <Typography variant="h6" sx={{ mb: 2 }}>Edit Job</Typography>
                <form onSubmit={handleSubmit}>
                    <TextField name="title" label="Title" fullWidth required sx={{ mb: 2 }} value={form.title} onChange={handleChange} />
                    <TextField name="location" label="Location" fullWidth sx={{ mb: 2 }} value={form.location} onChange={handleChange} />
                    <TextField name="employmentType" label="Employment Type" fullWidth sx={{ mb: 2 }} value={form.employmentType} onChange={handleChange} />
                    <TextField name="salaryRange" label="Salary Range" fullWidth sx={{ mb: 2 }} value={form.salaryRange} onChange={handleChange} />
                    <TextField name="requirements" label="Requirements" fullWidth multiline rows={3} sx={{ mb: 2 }} value={form.requirements} onChange={handleChange} />
                    <TextField name="description" label="Description" fullWidth multiline rows={4} sx={{ mb: 2 }} value={form.description} onChange={handleChange} />
                    <Button type="submit" variant="contained"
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
                    >Update</Button>
                </form>
            </Paper>
        </Box >
    );
}
