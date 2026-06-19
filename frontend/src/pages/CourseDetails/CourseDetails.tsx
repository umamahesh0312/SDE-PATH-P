// CourseDetails.tsx
// NEW FILE — place at: src/pages/CourseDetails/CourseDetails.tsx
// Receives selected course data from StartJourney via React Router state
// and displays full course details matching the existing UI style

import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, useTheme, Chip } from '@mui/material';
import { ArrowBack as BackIcon, PlayArrow as PlayIcon } from '@mui/icons-material';

// Same difficultyConfig as StartJourney for consistent styling
const difficultyConfig: Record<string, { bg: string; color: string; dot: string }> = {
  Beginner:     { bg: '#e8f0fe', color: '#0c5acf', dot: '#0c5acf' },
  Intermediate: { bg: '#e8f0fe', color: '#0c5acf', dot: '#0c5acf' },
  Advanced:     { bg: '#e8f0fe', color: '#0c5acf', dot: '#0c5acf' },
};

const CourseDetails: React.FC = () => {
  const theme = useTheme();

  // useLocation reads the course object passed from StartJourney via navigate()
  const location = useLocation();
  const navigate = useNavigate();

  // Extract course from router state
  const course = location.state?.course;

  // Safety fallback — if user visits /course-details directly with no data
  if (!course) {
    return (
      <Box sx={{ p: 6, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
          No course selected.
        </Typography>
        <Button
          onClick={() => navigate('/start-journey')}
          sx={{
            textTransform: 'none',
            fontWeight: 600,
            background: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
            color: '#fff',
            borderRadius: '10px',
            px: 3, py: 1,
          }}
        >
          Back to Courses
        </Button>
      </Box>
    );
  }

  const dc = difficultyConfig[course.difficulty];

  return (
    <Box sx={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      maxWidth: 780,
      mx: 'auto',
      px: { xs: 2, sm: 4 },
      py: 5,
    }}>

      {/* ── Back Button — same style as StartJourney filter menu back button ── */}
      <Button
        startIcon={<BackIcon />}
        onClick={() => navigate(-1)} // goes back to StartJourney
        sx={{
          mb: 4,
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '0.9rem',
          color: theme.palette.text.secondary,
          px: 0,
          '&:hover': { background: 'transparent', color: '#0c5acf' },
        }}
      >
        Back to Journeys
      </Button>

      {/* ── Main Card — same card style as StartJourney course cards ── */}
      <Box sx={{
        borderRadius: '18px',
        background: theme.palette.background.paper,
        border: `1.5px solid ${theme.palette.divider}`,
        boxShadow: '0 20px 48px rgba(0,0,0,0.10)',
        overflow: 'hidden',
      }}>

        {/* Gradient accent bar — identical to card accent bar in StartJourney */}
        <Box sx={{ height: 6, background: course.accent }} />

        <Box sx={{ p: { xs: 3, sm: 4 } }}>

          {/* ── Header: Icon + Title + Badge ── */}
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mb: 3 }}>

            {/* Course icon — same box style as StartJourney cards */}
            <Box sx={{
              width: 60, height: 60,
              borderRadius: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem',
              background: `${course.accentColor}12`,
              flexShrink: 0,
            }}>
              {course.icon}
            </Box>

            <Box sx={{ flex: 1 }}>
              <Typography variant="h5" sx={{
                fontWeight: 800,
                letterSpacing: '-0.3px',
                color: theme.palette.text.primary,
                lineHeight: 1.3,
                mb: 0.8,
              }}>
                {course.title}
              </Typography>

              {/* Badge — only rendered if the course has one (Trending, New, etc.) */}
              {course.badge && (
                <Chip
                  label={course.badge}
                  size="small"
                  sx={{
                    background: course.accentColor,
                    color: '#fff',
                    fontWeight: 700,
                    fontSize: '0.7rem',
                    height: 22,
                    letterSpacing: '0.3px',
                  }}
                />
              )}
            </Box>
          </Box>

          {/* ── Description ── */}
          <Typography sx={{
            fontSize: '0.95rem',
            color: theme.palette.text.secondary,
            lineHeight: 1.75,
            mb: 3.5,
          }}>
            {course.description}
          </Typography>

          {/* ── Stats Grid — same layout as StartJourney card stats row ── */}
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 1.5,
            mb: 3,
            p: 2,
            borderRadius: '12px',
            background: theme.palette.mode === 'dark'
              ? 'rgba(255,255,255,0.05)'
              : '#f8fafc',
            border: `1px solid ${theme.palette.divider}`,
          }}>
            {[
              { label: 'Duration',   value: course.duration },
              { label: 'Daily Pace', value: course.hoursPerDay },
              { label: 'Modules',    value: `${course.modules} mod` },
              { label: 'Learners',   value: `👥 ${course.learners}` },
            ].map(stat => (
              <Box key={stat.label} sx={{ textAlign: 'center', py: 0.5 }}>
                <Typography sx={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  color: theme.palette.text.primary,
                }}>
                  {stat.value}
                </Typography>
                <Typography sx={{
                  fontSize: '0.72rem',
                  color: theme.palette.text.secondary,
                  fontWeight: 500,
                }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>

          {/* ── Difficulty — same dot + pill style as StartJourney cards ── */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
            <Box sx={{
              width: 8, height: 8, borderRadius: '50%',
              background: dc.dot,
              boxShadow: `0 0 0 2px ${dc.dot}33`,
            }} />
            <Typography sx={{
              fontSize: '0.8rem',
              fontWeight: 600,
              color: dc.color,
              background: dc.bg,
              px: 1.4, py: 0.35,
              borderRadius: '6px',
            }}>
              {course.difficulty}
            </Typography>
          </Box>

          {/* ── Prerequisites — same pill style as StartJourney cards ── */}
          <Box sx={{
            display: 'flex', alignItems: 'center', gap: 0.8,
            mb: 4,
            px: 1.5, py: 1,
            borderRadius: '8px',
            background: course.prerequisites === 'No prerequisites' ? '#f0fdf4' : '#fffbeb',
            border: `1px solid ${
              course.prerequisites === 'No prerequisites' ? '#bbf7d0' : '#fde68a'
            }`,
          }}>
            <Typography sx={{
              fontSize: '0.8rem',
              color: course.prerequisites === 'No prerequisites' ? '#15803d' : '#92400e',
              fontWeight: 600,
            }}>
              {course.prerequisites === 'No prerequisites' ? '✅' : '📌'} {course.prerequisites}
            </Typography>
          </Box>

          {/* ── Start Learning CTA — same gradient button style as StartJourney ── */}
          <Button
            fullWidth
            startIcon={<PlayIcon />}
            sx={{
              py: 1.5,
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textTransform: 'none',
              background: course.accent,
              color: '#fff',
              boxShadow: `0 8px 24px ${course.accentColor}55`,
              '&:hover': {
                background: course.accent,
                boxShadow: `0 12px 28px ${course.accentColor}66`,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Start Learning
          </Button>

        </Box>
      </Box>
    </Box>
  );
};

export default CourseDetails;