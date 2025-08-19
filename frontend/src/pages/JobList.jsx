// import React, { useEffect, useState } from 'react';
// import { TextField, Grid, Box, Button, Paper } from '@mui/material';
// import api from '../api/api';
// import JobCard from '../components/JobCard';
// import { Link } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { keyframes } from '@mui/system';

// export default function JobList() {
//   const [jobs, setJobs] = useState([]);
//   const [q, setQ] = useState('');
//   const [location, setLocation] = useState('');
//   const { user } = useAuth();

//   // Animation keyframes
//   const fadeInUp = keyframes`
//     0% {
//       opacity: 0;
//       transform: translateY(20px);
//     }
//     100% {
//       opacity: 1;
//       transform: translateY(0);
//     }
//   `;

//   // Fetch jobs from backend
//   const fetchJobs = async () => {
//     try {
//       const res = await api.get('/jobs', { params: { q, location } });
//       setJobs(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // Initial load
//   useEffect(() => {
//     fetchJobs();
//   }, []);

//   // Auto-search with debounce
//   useEffect(() => {
//     const delayDebounce = setTimeout(() => {
//       fetchJobs();
//     }, 400);
//     return () => clearTimeout(delayDebounce);
//   }, [q, location]);

//   return (
//     <Box sx={{ px: 2 }}>
//       {/* Search bar */}
//       <Paper
//         sx={{
//           display: 'flex',
//           justifyContent: 'center',
//           alignItems: 'center',
//           gap: 2,
//           p: 2,
//           mb: 4,
//           background: 'rgba(255, 255, 255, 0.15)',
//           backdropFilter: 'blur(10px)',
//           WebkitBackdropFilter: 'blur(10px)',
//           borderRadius: '15px',
//           border: '1px solid rgba(255, 255, 255, 0.3)',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//           flexWrap: 'wrap',
//         }}
//       >
//         <TextField
//           placeholder="Search by keyword"
//           value={q}
//           onChange={(e) => setQ(e.target.value)}
//           sx={{
//             background: 'rgba(255, 255, 255, 0.25)',
//             borderRadius: '10px',
//             width: '250px',
//           }}
//         />
//         <TextField
//           placeholder="Location"
//           value={location}
//           onChange={(e) => setLocation(e.target.value)}
//           sx={{
//             background: 'rgba(255, 255, 255, 0.25)',
//             borderRadius: '10px',
//             width: '250px',
//           }}
//         />
//         {user?.role === 'admin' && (
//           <Button
//             component={Link}
//             to="/admin/jobs/create"
//             variant="contained"
//             sx={{
//               borderRadius: '10px',
//               height: '56px',
//               px: 3,
//               fontWeight: 'bold',
//             }}
//           >
//             Create Job
//           </Button>
//         )}
//       </Paper>

//       {/* Job cards horizontal scroll */}
//       <Grid
//         container
//         spacing={2}
//         sx={{
//           overflowX: 'auto',
//           flexWrap: 'nowrap',
//           pb: 2,
//           '&::-webkit-scrollbar': { height: 8 },
//           '&::-webkit-scrollbar-thumb': {
//             background: 'rgba(255,255,255,0.4)',
//             borderRadius: '10px',
//           },
//         }}
//       >
//         {jobs.map((job, index) => (
//           <Grid
//             item
//             key={job._id}
//             sx={{
//               flex: '0 0 auto',
//               animation: `${fadeInUp} 0.5s ease forwards`,
//               animationDelay: `${index * 0.1}s`, // Stagger effect
//               opacity: 0,
//             }}
//           >
//             <JobCard job={job} />
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// }




import React, { useEffect, useState } from 'react';
import { TextField, Grid, Box, Button, Paper, Pagination } from '@mui/material';
import api from '../api/api';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { keyframes } from '@mui/system';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [q, setQ] = useState('');
  const [location, setLocation] = useState('');
  const { user } = useAuth();

  // Pagination state
  const [page, setPage] = useState(1);
  const jobsPerPage = 8; // 4 per row × 2 rows

  // Animation keyframes
  const fadeInUp = keyframes`
    0% {
      opacity: 0;
      transform: translateY(20px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  `;

  // Fetch jobs from backend
  const fetchJobs = async () => {
    try {
      const res = await api.get('/jobs', { params: { q, location } });
      setJobs(res.data);
      setPage(1); // Reset to first page on new search
    } catch (err) {
      console.error(err);
    }
  };

  // Initial load
  useEffect(() => {
    fetchJobs();
  }, []);

  // Auto-search with debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchJobs();
    }, 400);
    return () => clearTimeout(delayDebounce);
  }, [q, location]);

  // Pagination logic
  const startIndex = (page - 1) * jobsPerPage;
  const currentJobs = jobs.slice(startIndex, startIndex + jobsPerPage);
  const totalPages = Math.ceil(jobs.length / jobsPerPage);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* Search bar */}
      <Paper
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 2,
          p: 2,
          mb: 4,
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          borderRadius: '15px',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          flexWrap: 'wrap',
        }}
      >
        <TextField
          placeholder="Search by keyword"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          sx={{
            background: 'rgba(255, 255, 255, 0.25)',
            borderRadius: '10px',
            width: '250px',
          }}
        />
        <TextField
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          sx={{
            background: 'rgba(255, 255, 255, 0.25)',
            borderRadius: '10px',
            width: '250px',
          }}
        />
        {user?.role === 'admin' && (
          <Button
            component={Link}
            to="/admin/jobs/create"
            variant="contained"
            sx={{
              borderRadius: '10px',
              height: '56px',
              px: 3,
              fontWeight: 'bold',
            }}
          >
            Create Job
          </Button>
        )}
      </Paper>

      {/* Job cards in grid */}
      <Grid container spacing={2}>
        {currentJobs.map((job, index) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={3}
            key={job._id}
            sx={{
              animation: `${fadeInUp} 0.5s ease forwards`,
              animationDelay: `${index * 0.1}s`,
              opacity: 0,
            }}
          >
            <JobCard job={job} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box display="flex" justifyContent="center" mt={4}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}
