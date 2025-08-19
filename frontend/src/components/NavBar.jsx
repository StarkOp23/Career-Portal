import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Avatar,
  useMediaQuery,
  useTheme,
  Tooltip
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import WorkIcon from '@mui/icons-material/Work';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    handleMenuClose();
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <>
      {/* Animated Gradient Line */}
      <Box
        sx={{
          height: '4px',
          background: 'linear-gradient(90deg, #ff4b2b, #ff416c, #ff4b2b)',
          backgroundSize: '300% 300%',
          animation: 'gradientMove 5s ease infinite'
        }}
      />
      <style>
        {`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>

      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: 'rgba(255, 255, 255, 0.08)', // subtle transparency
          backdropFilter: 'blur(12px) saturate(180%)', // blur + saturation for frost
          WebkitBackdropFilter: 'blur(12px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.2)', // subtle border
          color: '#0a0101ff', // white text
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', // soft shadow
          transition: 'all 0.3s ease',

        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 4 } }}>

          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <WorkIcon sx={{ mr: 1, color: 'primary.main', fontSize: 28 }} />
            <Typography
              variant="h6"
              component={Link}
              to="/"
              sx={{
                color: 'inherit',
                textDecoration: 'none',
                fontWeight: 'bold',
                letterSpacing: 0.5,
                '&:hover': { color: 'primary.main' }
              }}
            >
              JobNest
            </Typography>
          </Box>

          {/* Desktop Menu */}
          {!isMobile && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                color="inherit"
                component={Link}
                to="/"
                startIcon={<WorkIcon />}
                sx={{ textTransform: 'none', fontWeight: 500 }}
              >
                Jobs
              </Button>

              {!user && (
                <>
                  <Button
                    color="inherit"
                    component={Link}
                    to="/login"
                    sx={{ textTransform: 'none', fontWeight: 500 }}
                  >
                    Login
                  </Button>
                  <Button
                    variant="outlined"
                    component={Link}
                    to="/register"
                    sx={{
                      textTransform: 'none',
                      fontWeight: 500,
                      borderColor: 'rgba(255, 255, 255, 0.4)',
                      color: 'white',
                      '&:hover': {
                        borderColor: 'white',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)'
                      }
                    }}
                  >
                    Register
                  </Button>
                </>
              )}

              {user && user.role === 'candidate' && (
                <Button
                  color="inherit"
                  component={Link}
                  to="/dashboard"
                  startIcon={<DashboardIcon />}
                  sx={{ textTransform: 'none', fontWeight: 500 }}
                >
                  My Applications
                </Button>
              )}

              {user && user.role === 'admin' && (
                <Button
                  color="inherit"
                  component={Link}
                  to="/admin"
                  startIcon={<AdminPanelSettingsIcon />}
                  sx={{ textTransform: 'none', fontWeight: 500 }}
                >
                  Admin
                </Button>
              )}

              {user && (
                <>
                  <Tooltip title={user.name || 'Profile'}>
                    <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                      {user.name ? user.name[0].toUpperCase() : 'U'}
                    </Avatar>
                  </Tooltip>
                  <Button
                    color="error"
                    onClick={handleLogout}
                    startIcon={<LogoutIcon />}
                    sx={{ textTransform: 'none', fontWeight: 500 }}
                  >
                    Logout
                  </Button>
                </>
              )}
            </Box>
          )}

          {/* Mobile Menu */}
          {isMobile && (
            <>
              <IconButton size="large" edge="end" color="inherit" onClick={handleMenuOpen}>
                <MenuIcon />
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                PaperProps={{
                  elevation: 2,
                  sx: { minWidth: 220, mt: 1.5, boxShadow: '0px 2px 12px rgba(0,0,0,0.15)' },
                }}
              >

                <MenuItem component={Link} to="/" onClick={handleMenuClose}>
                  <WorkIcon sx={{ mr: 1.5 }} /> Jobs
                </MenuItem>

                {!user ? (
                  <>
                    <MenuItem component={Link} to="/login" onClick={handleMenuClose}>
                      Login
                    </MenuItem>
                    <MenuItem component={Link} to="/register" onClick={handleMenuClose}>
                      Register
                    </MenuItem>
                  </>
                ) : (
                  <>
                    {user.role === 'candidate' && (
                      <MenuItem component={Link} to="/dashboard" onClick={handleMenuClose}>
                        <DashboardIcon sx={{ mr: 1.5 }} /> My Applications
                      </MenuItem>
                    )}

                    {user.role === 'admin' && (
                      <MenuItem component={Link} to="/admin" onClick={handleMenuClose}>
                        <AdminPanelSettingsIcon sx={{ mr: 1.5 }} /> Admin
                      </MenuItem>
                    )}

                    <Divider />
                    <MenuItem onClick={handleLogout} sx={{ color: 'error.main', fontWeight: 500 }}>
                      <LogoutIcon sx={{ mr: 1.5 }} /> Logout
                    </MenuItem>
                  </>
                )}
              </Menu>
            </>
          )}
        </Toolbar>
      </AppBar >
    </>
  );
}
