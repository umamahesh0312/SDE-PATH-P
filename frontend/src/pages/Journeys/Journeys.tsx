import React from 'react';
import { Box, Card, CardContent, Typography, Button, LinearProgress, Chip } from '@mui/material';
import { Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material';

const Journeys: React.FC = () => {
  const activeJourneys = [
    {
      id: 1,
      title: 'Data Structures & Algorithms',
      progress: 65,
      status: 'In Progress',
      modules: 24,
      completedModules: 16,
      startDate: 'Mar 1, 2026',
    },
    {
      id: 2,
      title: 'System Design Fundamentals',
      progress: 40,
      status: 'In Progress',
      modules: 18,
      completedModules: 7,
      startDate: 'Feb 15, 2026',
    },
    {
      id: 3,
      title: 'Advanced Algorithms',
      progress: 80,
      status: 'Near Complete',
      modules: 28,
      completedModules: 22,
      startDate: 'Jan 10, 2026',
    },
  ];

  const completedJourneys = [
    {
      id: 4,
      title: 'Full Stack Development',
      completedDate: 'Feb 28, 2026',
      modules: 32,
    },
    {
      id: 5,
      title: 'Git & Version Control',
      completedDate: 'Feb 10, 2026',
      modules: 8,
    },
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          My Journeys
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Track your learning progress and manage your active journeys.
        </Typography>
      </Box>

      {/* Active Journeys */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
        Active Journeys ({activeJourneys.length})
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, marginBottom: 4 }}>
        {activeJourneys.map((journey) => (
          <Card sx={{ borderRadius: '12px' }} key={journey.id}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 1 }}>
                    {journey.title}
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Started: {journey.startDate}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      {journey.completedModules}/{journey.modules} modules
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Button size="small" startIcon={<EditIcon />} variant="outlined">
                    Continue
                  </Button>
                  <Button size="small" startIcon={<DeleteIcon />} color="error" variant="text">
                    Remove
                  </Button>
                </Box>
              </Box>
              <Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: '500' }}>
                    Progress
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {journey.progress}%
                  </Typography>
                </Box>
                <LinearProgress variant="determinate" value={journey.progress} />
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Completed Journeys */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
        Completed Journeys ({completedJourneys.length})
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {completedJourneys.map((journey) => (
          <Card sx={{ borderRadius: '12px', position: 'relative', overflow: 'hidden' }} key={journey.id}>
            <Box sx={{ position: 'absolute', top: 0, right: 0, fontSize: '48px', opacity: 0.1 }}>
              ✓
            </Box>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 1 }}>
                {journey.title}
              </Typography>
              <Box sx={{ marginBottom: 2 }}>
                <Chip label="Completed" color="success" variant="filled" size="small" sx={{ marginRight: 1 }} />
                <Chip label={`${journey.modules} modules`} size="small" variant="outlined" />
              </Box>
              <Typography variant="body2" sx={{ color: '#999' }}>
                Completed on {journey.completedDate}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default Journeys;
