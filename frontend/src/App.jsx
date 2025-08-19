import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Container } from '@mui/material';
import NavBar from './components/NavBar';
import Login from './pages/Login';
import Register from './pages/Register';
import JobList from './pages/JobList';
import JobDetails from './pages/JobDetails';
import CandidateDashboard from './pages/CandidateDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CreateJob from './pages/CreateJob';
import EditJob from './pages/EditJobs'; // <-- Import EditJob
import ApplicationsList from './pages/ApplicationsList';
import PrivateRoute from './components/PrivateRoute';
import './App.css';
// import AdminAnalytics from './pages/AdminAnalytics';

export default function App() {
  return (
    <>
      <NavBar />
      <Container sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* candidate routes */}
          <Route element={<PrivateRoute allowedRoles={['candidate', 'admin']} />}>
            <Route path="/dashboard" element={<CandidateDashboard />} />
          </Route>

          {/* admin routes */}
          <Route element={<PrivateRoute allowedRoles={['admin']} />}>
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/jobs/create" element={<CreateJob />} />
            <Route path="/admin/jobs/:jobId/applications" element={<ApplicationsList />} />
            <Route path="/admin/jobs/:id/edit" element={<EditJob />} /> {/* Edit route */}
          </Route>


          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Container>
    </>
  );
}
