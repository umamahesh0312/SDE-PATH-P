import React from 'react';
import { Box, Card, CardContent, Typography, Button, Chip } from '@mui/material';
import { PlayArrow as PlayIcon } from '@mui/icons-material';

const CodePractice: React.FC = () => {
  const problems = [
    {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      category: 'Arrays',
      solved: true,
      topic: 'Hash Map',
    },
    {
      id: 2,
      title: 'Add Two Numbers',
      difficulty: 'Medium',
      category: 'Linked Lists',
      solved: false,
      topic: 'Recursion',
    },
    {
      id: 3,
      title: 'Longest Substring Without Repeating',
      difficulty: 'Medium',
      category: 'Strings',
      solved: true,
      topic: 'Sliding Window',
    },
    {
      id: 4,
      title: 'Median of Two Sorted Arrays',
      difficulty: 'Hard',
      category: 'Arrays',
      solved: false,
      topic: 'Binary Search',
    },
    {
      id: 5,
      title: 'Regular Expression Matching',
      difficulty: 'Hard',
      category: 'Strings',
      solved: false,
      topic: 'Dynamic Programming',
    },
    {
      id: 6,
      title: 'Container With Most Water',
      difficulty: 'Medium',
      category: 'Arrays',
      solved: true,
      topic: 'Two Pointers',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return { bg: '#e8f5e9', color: '#43a047' };
      case 'Medium':
        return { bg: '#fff3e0', color: '#f57c00' };
      case 'Hard':
        return { bg: '#ffebee', color: '#e53935' };
      default:
        return { bg: '#e3f2fd', color: '#1976d2' };
    }
  };

  const solvedCount = problems.filter((p) => p.solved).length;
  const totalCount = problems.length;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          Code Practice
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Solve coding problems and improve your skills. {solvedCount} of {totalCount} problems solved.
        </Typography>
      </Box>

      {/* Filter Section */}
      <Box sx={{ marginBottom: 3, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Chip label="All" variant="filled" color="primary" />
        <Chip label="Easy" variant="outlined" />
        <Chip label="Medium" variant="outlined" />
        <Chip label="Hard" variant="outlined" />
      </Box>

      {/* Problems Grid */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
        {problems.map((problem) => {
          const colors = getDifficultyColor(problem.difficulty);
          return (
            <Card
              key={problem.id}
              sx={{
                borderRadius: '12px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                position: 'relative',
                '&:hover': {
                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              {/* Solved Badge */}
              {problem.solved && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 8,
                    right: 8,
                    backgroundColor: '#43a047',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '32px',
                    height: '32px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px',
                    fontWeight: 'bold',
                  }}
                >
                  ✓
                </Box>
              )}

              <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 1 }}>
                  {problem.title}
                </Typography>

                <Box sx={{ marginBottom: 2, flex: 1 }}>
                  <Box sx={{ display: 'flex', gap: 1, marginBottom: 1, flexWrap: 'wrap' }}>
                    <Chip
                      label={problem.difficulty}
                      size="small"
                      sx={{
                        backgroundColor: colors.bg,
                        color: colors.color,
                        fontWeight: '600',
                      }}
                    />
                    <Chip label={problem.topic} size="small" variant="outlined" />
                  </Box>
                  <Typography variant="body2" sx={{ color: '#999' }}>
                    {problem.category}
                  </Typography>
                </Box>

                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<PlayIcon />}
                  sx={{
                    backgroundColor: '#e94560',
                    '&:hover': { backgroundColor: '#d63a50' },
                  }}
                >
                  {problem.solved ? 'Review' : 'Solve'}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Box>
  );
};

export default CodePractice;
