import React, { useState } from 'react';
import {
  TextField,
  Button,
  Paper,
  Typography,
  Box,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Alert,
  IconButton,
  InputAdornment,
  Link,
  CircularProgress,
  Fade,
  Divider
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  PersonAdd,
  Badge,
  Email,
  Lock
} from '@mui/icons-material';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const GradientPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  maxWidth: 480,
  margin: 'auto',
  borderRadius: 16,
  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  background: 'linear-gradient(to bottom right, #ffffff, #f5f5f5)',
}));

const SubmitButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(3),
  padding: theme.spacing(1.5),
  borderRadius: 12,
  fontWeight: 600,
  letterSpacing: 0.5,
  background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
}));

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('candidate');
  const [err, setErr] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setIsLoading(true);

    try {
      await api.post('/auth/register', { name, email, password, role });
      navigate('/login');
    } catch (error) {
      setErr(error.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        // minHeight: '100vh',
        alignItems: 'center',
        // background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        p: 2
      }}
    >
      <GradientPaper>
        <Box textAlign="center" mb={3}>
          <PersonAdd sx={{
            fontSize: 60,
            color: 'primary.main',
            background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
            borderRadius: '50%',
            p: 1,
            boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)'
          }} />
          <Typography variant="h4" component="h1" sx={{
            mt: 2,
            fontWeight: 700,
            background: 'linear-gradient(45deg, #1976d2 30%, #2196f3 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            Create Account
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Join us to get started
          </Typography>
        </Box>

        {err && (
          <Fade in={!!err}>
            <Alert severity="error" sx={{ mb: 3 }}>
              {err}
            </Alert>
          </Fade>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Full Name"
            required
            fullWidth
            margin="normal"
            variant="outlined"
            value={name}
            onChange={(e) => setName(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Badge color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 12,
              }
            }}
          />

          <TextField
            label="Email Address"
            type="email"
            required
            fullWidth
            margin="normal"
            variant="outlined"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Email color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 12,
              }
            }}
          />

          <TextField
            label="Password"
            type={showPassword ? 'text' : 'password'}
            required
            fullWidth
            margin="normal"
            variant="outlined"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Lock color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label="toggle password visibility"
                    onClick={handleClickShowPassword}
                    edge="end"
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 12,
              }
            }}
          />

          <FormControl fullWidth margin="normal">
            <InputLabel id="role-label">Account Type</InputLabel>
            <Select
              labelId="role-label"
              value={role}
              label="Account Type"
              onChange={(e) => setRole(e.target.value)}
              sx={{
                borderRadius: 12,
                '& .MuiOutlinedInput-root': {
                  borderRadius: 12,
                }
              }}
            >
              <MenuItem value="candidate">Candidate</MenuItem>
              <MenuItem value="admin">Admin (for demo)</MenuItem>
            </Select>
          </FormControl>

          <SubmitButton
            type="submit"
            fullWidth
            variant="contained"
            disabled={isLoading}
          >
            {isLoading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              'Create Account'
            )}
          </SubmitButton>

          <Divider sx={{ my: 3 }}>OR</Divider>

          <Box textAlign="center" mt={2}>
            <Typography variant="body2" color="text.secondary">
              Already have an account?{' '}
              <Link href="/login" color="primary" fontWeight={600}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </Box>
      </GradientPaper>
    </Box>
  );
}