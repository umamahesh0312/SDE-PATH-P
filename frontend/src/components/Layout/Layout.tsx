import React from 'react';
import { Box, AppBar, Toolbar, Typography, Avatar, Menu, MenuItem } from '@mui/material';
import {
  Notifications as NotificationIcon,
  Person as ProfileIcon,
} from '@mui/icons-material';
import Sidebar from '../Sidebar/Sidebar';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
  isDarkMode?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, isDarkMode = false }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleProfileClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <Box sx={{ display: 'flex' }}>
      {/* Sidebar */}
      <Sidebar isDarkMode={isDarkMode} />

      {/* Main Content */}
      <Box sx={{ flex: 1 }}>
        {/* Top AppBar */}
        <AppBar
          position="static"
          sx={{
            backgroundColor: isDarkMode ? '#162A3A' : '#fff',
            color: isDarkMode ? '#fff' : '#1976D2',
            boxShadow: '0 2px 8px rgba(25, 118, 210, 0.15)',
            zIndex: 1200,
          }}
        >
          <Toolbar>
            <Typography variant="h6" sx={{ flex: 1, fontWeight: 'bold', color: '#1976D2' }}>
              SDE Learning Platform
            </Typography>

            {/* Notifications */}
            <Box
              sx={{
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '8px',
                transition: 'background-color 0.3s ease',
                '&:hover': {
                  backgroundColor: isDarkMode ? '#1E3A5F' : '#E3F2FD',
                },
              }}
            >
              <NotificationIcon sx={{ color: isDarkMode ? '#64B5F6' : '#1976D2' }} />
            </Box>

            {/* Profile Avatar */}
            <Avatar
              onClick={handleProfileClick}
              sx={{
                backgroundColor: '#1976D2',
                cursor: 'pointer',
                marginLeft: 2,
                fontWeight: 'bold',
              }}
            >
              U
            </Avatar>

            {/* Profile Menu */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              <MenuItem onClick={handleClose}>
                <ProfileIcon sx={{ marginRight: 1 }} />
                View Profile
              </MenuItem>
              <MenuItem onClick={handleClose}>Edit Profile</MenuItem>
              <MenuItem onClick={handleClose}>Settings</MenuItem>
              <MenuItem onClick={handleClose}>Logout</MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Page Content */}
        <Box
          sx={{
            padding: '32px 24px',
            backgroundColor: isDarkMode ? '#0D1B2A' : '#FAFAFA',
            minHeight: 'calc(100vh - 64px)',
            color: isDarkMode ? '#fff' : '#000',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
