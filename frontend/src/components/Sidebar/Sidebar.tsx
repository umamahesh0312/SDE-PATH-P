import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Avatar,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Stars as JourneyIcon,
  Assignment as AssessmentIcon,
  SmartToy as AiTutorIcon,
  Code as CodeIcon,
  LibraryBooks as ResourcesIcon,
  Settings as SettingsIcon,
  Logout as LogoutIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.css';

const DRAWER_WIDTH = 280;
const COLLAPSED_WIDTH = 80;

interface SidebarItem {
  label: string;
  icon: string;
  path: string;
  section?: string;
}

const menuItems: SidebarItem[] = [
  { label: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
  { label: 'Start Journey', icon: 'journey', path: '/start-journey' },
  { label: 'My Journeys', icon: 'journey', path: '/journeys' },
  { label: 'Assessments', icon: 'assessment', path: '/assessments' },
  { label: 'AI Tutor', icon: 'tutor', path: '/ai-tutor' },
  { label: 'Code Practice', icon: 'code', path: '/code-practice' },
  { label: 'Resources', icon: 'resources', path: '/resources' },
  { label: 'Settings', icon: 'settings', path: '/settings' },
  { label: 'Logout', icon: 'logout', path: '/logout' },
];

const getIconComponent = (iconName: string) => {
  switch (iconName) {
    case 'dashboard':
      return <DashboardIcon />;
    case 'journey':
      return <JourneyIcon />;
    case 'assessment':
      return <AssessmentIcon />;
    case 'tutor':
      return <AiTutorIcon />;
    case 'code':
      return <CodeIcon />;
    case 'resources':
      return <ResourcesIcon />;
    case 'settings':
      return <SettingsIcon />;
    case 'logout':
      return <LogoutIcon />;
    default:
      return <DashboardIcon />;
  }
};

interface SidebarProps {
  isDarkMode?: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isDarkMode = false }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [collapsed, setCollapsed] = React.useState(false);

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleCollapseToggle = () => {
    setCollapsed(!collapsed);
  };

  const renderMenuItems = () => (
    <>
      {menuItems.map((item) => (
        <Tooltip key={item.path} title={collapsed ? item.label : ''} placement="right">
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              sx={{
                margin: collapsed ? '6px auto' : '6px',
                padding: collapsed ? '12px' : '12px 14px',
                borderRadius: '12px',
                width: collapsed ? '48px' : 'auto',
                justifyContent: collapsed ? 'center' : 'flex-start',
                backgroundColor:
                  location.pathname === item.path ? '#1976D2' : 'transparent',
                color: location.pathname === item.path ? '#fff' : isDarkMode ? '#90CAF9' : '#555',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                boxShadow: location.pathname === item.path ? '0 4px 12px rgba(25, 118, 210, 0.25)' : 'none',
                '&:hover': {
                  backgroundColor: location.pathname === item.path ? '#1565C0' : isDarkMode ? 'rgba(25, 118, 210, 0.1)' : 'rgba(25, 118, 210, 0.08)',
                  color: location.pathname === item.path ? '#fff' : isDarkMode ? '#64B5F6' : '#1976D2',
                  transform: 'translateY(-2px)',
                  boxShadow: location.pathname === item.path ? '0 6px 16px rgba(25, 118, 210, 0.3)' : 'none',
                },
                '& .MuiListItemIcon-root': {
                  color: 'inherit',
                  minWidth: collapsed ? '24px' : '40px',
                },
              }}
            >
              <ListItemIcon>{getIconComponent(item.icon)}</ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '14px',
                    fontWeight: '500',
                  }}
                />
              )}
            </ListItemButton>
          </ListItem>
        </Tooltip>
      ))}
    </>
  );

  const drawerContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflowY: 'auto',
        overflowX: 'hidden',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
        msOverflowStyle: 'none',
      }}
    >
      <Box
        sx={{
          padding: collapsed ? '16px' : '20px 16px',
          display: 'flex',
          alignItems: 'center',
          gap: collapsed ? 0 : 2,
          borderBottom: isDarkMode ? '1px solid rgba(25, 118, 210, 0.1)' : '1px solid rgba(25, 118, 210, 0.08)',
          justifyContent: collapsed ? 'center' : 'space-between',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          minHeight: collapsed ? '64px' : '72px',
          background: isDarkMode ? 'rgba(25, 118, 210, 0.05)' : 'rgba(25, 118, 210, 0.02)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, overflow: 'hidden' }}>
          {!collapsed && (
            <Avatar
              src="/Logo.png"
              alt="SDE Path"
              sx={{
                width: 44,
                height: 44,
                flexShrink: 0,
                boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                '&:hover': {
                  transform: 'scale(1.05)',
                  boxShadow: '0 6px 16px rgba(25, 118, 210, 0.4)',
                },
              }}
            />
          )}
          {!collapsed && (
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                fontSize: '18px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
              }}
            >
              SDE Path
            </Typography>
          )}
        </Box>

        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
          <Tooltip title={collapsed ? 'Expand' : 'Collapse'}>
            <IconButton
              onClick={handleCollapseToggle}
              size="small"
              sx={{
                color: isDarkMode ? '#64B5F6' : '#1976D2',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                borderRadius: '8px',
                '&:hover': {
                  transform: 'scale(1.08)',
                  color: '#1976D2',
                  backgroundColor: isDarkMode ? 'rgba(25, 118, 210, 0.15)' : 'rgba(25, 118, 210, 0.1)',
                },
              }}
            >
              {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
          <IconButton onClick={handleDrawerToggle} size="small">
            <CloseIcon sx={{ color: isDarkMode ? '#fff' : '#000' }} />
          </IconButton>
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflow: 'hidden' }}>
        <List sx={{ padding: '12px 8px' }}>
          {renderMenuItems()}
        </List>
      </Box>
    </Box>
  );

  return (
    <>
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', sm: 'block' },
          width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
          flexShrink: 0,
          transition: 'width 0.3s ease',
          '& .MuiDrawer-paper': {
            width: collapsed ? COLLAPSED_WIDTH : DRAWER_WIDTH,
            boxSizing: 'border-box',
            backgroundColor: isDarkMode ? '#162A3A' : '#ffffff',
            color: isDarkMode ? '#fff' : '#000',
            borderRight: isDarkMode ? '1px solid rgba(25, 118, 210, 0.15)' : '1px solid rgba(25, 118, 210, 0.1)',
            transition: 'width 0.3s ease',
            overflowX: 'hidden',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      <Box sx={{ display: { xs: 'block', sm: 'none' }, position: 'fixed', top: 64, left: 0, zIndex: 1300 }}>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          onClick={handleDrawerToggle}
          sx={{
            color: isDarkMode ? '#fff' : '#000',
            margin: '12px',
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        sx={{
          display: { xs: 'block', sm: 'none' },
          '& .MuiDrawer-paper': {
            width: DRAWER_WIDTH,
            backgroundColor: isDarkMode ? '#162A3A' : '#ffffff',
            color: isDarkMode ? '#fff' : '#000',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;
