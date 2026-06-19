import React from 'react';
import { Box, Card, CardContent, Typography, Switch, FormControlLabel, Button, Divider } from '@mui/material';
import { Brightness4 as DarkIcon, Brightness7 as LightIcon } from '@mui/icons-material';

interface SettingsProps {
  isDarkMode: boolean;
  onThemeToggle: (isDark: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ isDarkMode, onThemeToggle }) => {
  return (
    <Box>
      {/* Header */}
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          Settings
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Manage your preferences and account settings.
        </Typography>
      </Box>

      {/* Theme Settings Card */}
      <Card sx={{ borderRadius: '12px', marginBottom: 3, backgroundColor: '#fff' }}>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              {isDarkMode ? (
                <DarkIcon sx={{ fontSize: '32px', color: '#9c27b0' }} />
              ) : (
                <LightIcon sx={{ fontSize: '32px', color: '#ff9800' }} />
              )}
              <Box>
                <Typography variant="h6" sx={{ fontWeight: '600' }}>
                  Theme Mode
                </Typography>
                <Typography variant="body2" sx={{ color: '#999' }}>
                  Toggle between light and dark mode
                </Typography>
              </Box>
            </Box>
            <FormControlLabel
              control={<Switch checked={isDarkMode} onChange={(e) => onThemeToggle(e.target.checked)} size="medium" />}
              label={isDarkMode ? 'Dark' : 'Light'}
            />
          </Box>
        </CardContent>
      </Card>

      <Divider sx={{ margin: '24px 0' }} />

      {/* General Settings */}
      <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 2 }}>
        General Settings
      </Typography>

      <Card sx={{ borderRadius: '12px', marginBottom: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Enable Notifications"
            />
            <FormControlLabel
              control={<Switch defaultChecked />}
              label="Email Updates on Progress"
            />
            <FormControlLabel
              control={<Switch defaultChecked={false} />}
              label="Show Learning Recommendations"
            />
          </Box>
        </CardContent>
      </Card>

      <Divider sx={{ margin: '24px 0' }} />

      {/* Profile Settings */}
      <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 2 }}>
        Profile Settings
      </Typography>

      <Card sx={{ borderRadius: '12px', marginBottom: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: '600', marginBottom: 1 }}>
                Name
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                John Doe
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: '600', marginBottom: 1 }}>
                Email
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                john@example.com
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: '600', marginBottom: 1 }}>
                Joined
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                January 15, 2024
              </Typography>
            </Box>
            <Button variant="outlined" sx={{ marginTop: 2 }}>
              Edit Profile
            </Button>
          </Box>
        </CardContent>
      </Card>

      <Divider sx={{ margin: '24px 0' }} />

      {/* Danger Zone */}
      <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 2, color: '#e53935' }}>
        Danger Zone
      </Typography>

      <Card sx={{ borderRadius: '12px', backgroundColor: '#ffebee' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: '600', marginBottom: 0.5 }}>
                Delete Account
              </Typography>
              <Typography variant="body2" sx={{ color: '#666' }}>
                Permanently delete your account and all data
              </Typography>
            </Box>
            <Button variant="contained" sx={{ backgroundColor: '#e53935', '&:hover': { backgroundColor: '#c62828' } }}>
              Delete
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Settings;
