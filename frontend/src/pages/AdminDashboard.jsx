import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Box,
  Divider,
  Tooltip,
  Grid,
  Chip,
  Card,
  CardContent,
} from "@mui/material";
import { Link } from "react-router-dom";
import api from "../api/api";
import {
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  AssignmentTurnedIn as AssignmentTurnedInIcon,
} from "@mui/icons-material";

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState({ jobCounts: {}, statusCounts: {} });

  const fetch = async () => {
    try {
      const res = await api.get("/jobs");
      setJobs(res.data.jobs || res.data);

      const appsRes = await api.get("/applications");
      const apps = appsRes.data;

      const jobCounts = {};
      apps.forEach((a) => {
        const jobTitle = a.jobId?.title || "Unknown";
        jobCounts[jobTitle] = (jobCounts[jobTitle] || 0) + 1;
      });

      const statusCounts = {};
      apps.forEach((a) => {
        statusCounts[a.status] = (statusCounts[a.status] || 0) + 1;
      });

      setStats({ jobCounts, statusCounts });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetch();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;
    try {
      await api.delete(`/jobs/${id}`);
      fetch();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: 4, minHeight: "100vh", backgroundColor: "#c6d4f176" }}>
      <Typography
        variant="h4"
        sx={{
          mb: 4,
          textAlign: "center",
          fontWeight: "bold",
          color: "#1976d2",
        }}
      >
        Admin Dashboard
      </Typography>

      {/* Stats Section */}
      {/* <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, textAlign: "center" }}>
            <CardContent>
              <WorkIcon color="primary" fontSize="large" />
              <Typography variant="h6" sx={{ mt: 1 }}>
                Total Jobs
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {jobs.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, textAlign: "center" }}>
            <CardContent>
              <PeopleIcon color="secondary" fontSize="large" />
              <Typography variant="h6" sx={{ mt: 1 }}>
                Applications
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {Object.values(stats.jobCounts).reduce((a, b) => a + b, 0)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={4}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, textAlign: "center" }}>
            <CardContent>
              <AssignmentTurnedInIcon color="success" fontSize="large" />
              <Typography variant="h6" sx={{ mt: 1 }}>
                Status Types
              </Typography>
              <Box sx={{ display: "flex", justifyContent: "center", gap: 1, mt: 1, flexWrap: "wrap" }}>
                {Object.entries(stats.statusCounts).map(([status, count]) => (
                  <Chip key={status} label={`${status}: ${count}`} color="info" variant="outlined" />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid> */}

      {/* Jobs List Section */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: 3,
          backgroundColor: "white",
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Job Listings
          </Typography>
          <Tooltip title="Create Job">
            <IconButton
              component={Link}
              to="/admin/jobs/create"
              color="primary"
              sx={{
                bgcolor: "#1976d2",
                color: "white",
                "&:hover": { bgcolor: "#115293" },
              }}
            >
              <AddIcon />
            </IconButton>
          </Tooltip>
        </Box>

        <Divider sx={{ mb: 2 }} />

        <List>
          {jobs.map((j) => (
            <ListItem
              key={j._id}
              sx={{
                mb: 2,
                borderRadius: 2,
                p: 2,
                backgroundColor: "#f5f7fa",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.2s",
                "&:hover": { backgroundColor: "#e9f3ff" },
              }}
            >
              <Box>
                <ListItemText
                  primary={<Typography fontWeight="bold">{j.title}</Typography>}
                  secondary={<Typography variant="body2" color="text.secondary">{j.location}</Typography>}
                />
              </Box>

              <Box sx={{ display: "flex", gap: 1 }}>
                <Tooltip title="View Applications">
                  <IconButton
                    component={Link}
                    to={`/admin/jobs/${j._id}/applications`}
                    color="primary"
                  >
                    <VisibilityIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Edit Job">
                  <IconButton
                    component={Link}
                    to={`/admin/jobs/${j._id}/edit`}
                    sx={{ color: "#9c27b0" }}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Delete Job">
                  <IconButton onClick={() => handleDelete(j._id)} color="error">
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </Box>
            </ListItem>
          ))}
        </List>
      </Paper>
    </Box>
  );
}
