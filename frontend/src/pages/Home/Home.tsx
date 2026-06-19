import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { Code as CodeIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)',
        color: '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center' }}>
          <Box
            sx={{
              fontSize: '80px',
              marginBottom: 2,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <CodeIcon sx={{ fontSize: '80px' }} />
          </Box>

          <Typography variant="h3" sx={{ fontWeight: 'bold', marginBottom: 2 }}>
            Welcome to SDE Path
          </Typography>

          <Typography variant="h6" sx={{ marginBottom: 4, opacity: 0.9 }}>
            Your comprehensive platform to master Software Development and ace technical interviews.
            Learn DSA, System Design, and Full Stack Development through structured journeys,
            real-world problems, and AI-powered tutoring.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                backgroundColor: '#fff',
                color: '#1d4ed8',
                fontWeight: 'bold',
                padding: '12px 32px',
                '&:hover': {
                  backgroundColor: '#f0f0f0',
                },
              }}
              onClick={() => navigate('/dashboard')}
            >
              Go to Dashboard
            </Button>

            <Button
              variant="outlined"
              size="large"
              sx={{
                borderColor: '#fff',
                color: '#fff',
                fontWeight: 'bold',
                padding: '12px 32px',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                },
              }}
              onClick={() => navigate('/start-journey')}
            >
              Start Learning
            </Button>
          </Box>

          {/* Features Overview */}
          <Box sx={{ marginTop: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: 3 }}>
              What You'll Get
            </Typography>
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 2,
              }}
            >
              {[
                '📚 Structured Learning Journeys',
                '🤖 AI-Powered Tutor',
                '💻 Coding Practice Problems',
                '📝 Mock Assessments',
                '🎯 Interview Preparation',
                '📊 Progress Tracking',
              ].map((feature, idx) => (
                <Box
                  key={idx}
                  sx={{
                    backgroundColor: 'rgba(255,255,255,0.15)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    padding: '16px',
                    borderRadius: '8px',
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: '500' }}>
                    {feature}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
