import React from 'react';
import { Box, Card, CardContent, Typography, Button, Chip } from '@mui/material';
import {
  CheckCircle as PassIcon,
  Cancel as FailIcon,
  Schedule as PendingIcon,
} from '@mui/icons-material';

const Assessments: React.FC = () => {
  const assessments = [
    {
      id: 1,
      title: 'DSA Basics Quiz',
      journey: 'Data Structures & Algorithms',
      status: 'Passed',
      score: 92,
      totalQuestions: 20,
      date: 'Mar 5, 2026',
    },
    {
      id: 2,
      title: 'Array Problems Assessment',
      journey: 'Data Structures & Algorithms',
      status: 'Passed',
      score: 85,
      totalQuestions: 15,
      date: 'Mar 3, 2026',
    },
    {
      id: 3,
      title: 'Linked List Challenge',
      journey: 'Data Structures & Algorithms',
      status: 'Passed',
      score: 78,
      totalQuestions: 12,
      date: 'Feb 28, 2026',
    },
    {
      id: 4,
      title: 'System Design Concepts',
      journey: 'System Design Fundamentals',
      status: 'Pending',
      score: null,
      totalQuestions: 25,
      date: 'Mar 12, 2026',
    },
    {
      id: 5,
      title: 'Advanced DSA Quiz',
      journey: 'Advanced Algorithms',
      status: 'Pending',
      score: null,
      totalQuestions: 30,
      date: 'Mar 15, 2026',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <PassIcon sx={{ color: '#43a047', fontSize: '20px' }} />;
      case 'Failed':
        return <FailIcon sx={{ color: '#e53935', fontSize: '20px' }} />;
      case 'Pending':
        return <PendingIcon sx={{ color: '#f57c00', fontSize: '20px' }} />;
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Passed':
        return { bg: '#e8f5e9', color: '#43a047' };
      case 'Failed':
        return { bg: '#ffebee', color: '#e53935' };
      case 'Pending':
        return { bg: '#fff3e0', color: '#f57c00' };
      default:
        return { bg: '#e3f2fd', color: '#1976d2' };
    }
  };

  const passedCount = assessments.filter((a) => a.status === 'Passed').length;
  const failedCount = assessments.filter((a) => a.status === 'Failed').length;
  const pendingCount = assessments.filter((a) => a.status === 'Pending').length;
  const avgScore = assessments
    .filter((a) => a.score)
    .reduce((acc, a) => acc + (a.score || 0), 0) / passedCount;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          Assessments
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Track your assessment performance and prepare for upcoming tests.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: 3, marginBottom: 4 }}>
        <Card sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #43a047 0%, #66bb6a 100%)', color: '#fff' }}>
          <CardContent>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Passed
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
              {passedCount}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #e53935 0%, #ef5350 100%)', color: '#fff' }}>
          <CardContent>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Failed
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
              {failedCount}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #f57c00 0%, #fb8c00 100%)', color: '#fff' }}>
          <CardContent>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Pending
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
              {pendingCount}
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: '12px', background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)', color: '#fff' }}>
          <CardContent>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Avg Score
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 'bold', marginTop: 1 }}>
              {Math.round(avgScore)}%
            </Typography>
          </CardContent>
        </Card>
      </Box>

      {/* Assessments List */}
      <Typography variant="h6" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
        All Assessments
      </Typography>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        {assessments.map((assessment) => {
          const colors = getStatusColor(assessment.status);
          return (
            <Card sx={{ borderRadius: '12px' }} key={assessment.id}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    {getStatusIcon(assessment.status)}
                    <Box>
                      <Typography variant="h6" sx={{ fontWeight: '600' }}>
                        {assessment.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#666' }}>
                        {assessment.journey}
                      </Typography>
                    </Box>
                  </Box>
                  <Chip label={assessment.status} sx={{ backgroundColor: colors.bg, color: colors.color, fontWeight: '600' }} />
                </Box>

                <Box sx={{ display: 'flex', gap: 3, marginBottom: 2 }}>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Questions: {assessment.totalQuestions}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Date: {assessment.date}
                  </Typography>
                  {assessment.score && (
                    <Typography variant="body2" sx={{ color: '#43a047', fontWeight: '600' }}>
                      Score: {assessment.score}%
                    </Typography>
                  )}
                </Box>

                {assessment.status === 'Pending' ? (
                  <Button variant="contained" sx={{ backgroundColor: '#e94560', '&:hover': { backgroundColor: '#d63a50' } }}>
                    Take Assessment
                  </Button>
                ) : (
                  <Button variant="outlined">View Results</Button>
                )}
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default Assessments;
