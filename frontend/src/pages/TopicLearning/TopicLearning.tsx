// src/pages/TopicLearning/TopicLearning.tsx
// NEW FILE — the learning page for any topic
// URL: /learn/:topicId
// Reads topicId from URL → loads content from topicContent.ts
// Shows: Intro → Concepts → Practice → Extra links

import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, useTheme } from '@mui/material';
import { ArrowBack as BackIcon, ArrowForward as NextIcon } from '@mui/icons-material';
import { getTopicContent } from '../../data/topicContent';

const TopicLearning: React.FC = () => {
  const theme = useTheme();
  const { topicId } = useParams<{ topicId: string }>();
  const navigate = useNavigate();

  // Load content — uses custom content if available, fallback otherwise
  const content = getTopicContent(topicId || '');

  // Track which section the user is on: 0=intro, 1=concepts, 2=practice, 3=extras
  const [activeSection, setActiveSection] = useState(0);

  const sections = [
    { label: '📖 Intro',    key: 'intro' },
    { label: '🧠 Concepts', key: 'concepts' },
    { label: '🛠 Practice', key: 'practice' },
    { label: '🔗 Resources',key: 'extras' },
  ];

  return (
    <Box sx={{
      fontFamily: "'DM Sans','Segoe UI',sans-serif",
      px: { xs: 2, sm: 4 },
      py: 4,
    }}>

      {/* ── Back button ── */}
      <Button
        startIcon={<BackIcon />}
        onClick={() => navigate(-1)}
        sx={{
          mb: 4, textTransform: 'none',
          fontWeight: 600, fontSize: '0.88rem',
          color: theme.palette.text.secondary, px: 0,
          '&:hover': { background: 'transparent', color: theme.palette.text.primary },
        }}
      >
        Back to Roadmap
      </Button>

      {/* ── Topic title ── */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4 }}>
        <Box sx={{
          width: 5, height: 32, borderRadius: 3,
          background: theme.palette.text.primary, opacity: 0.15,
        }} />
        <Typography variant="h4" sx={{
          fontWeight: 800, letterSpacing: '-0.4px',
          color: theme.palette.text.primary,
        }}>
          {content.title}
        </Typography>
      </Box>

      {/* ── Section tabs ── */}
      <Box sx={{
        display: 'flex', gap: 1, mb: 4, flexWrap: 'wrap',
        p: 0.8, borderRadius: '12px',
        background: theme.palette.mode === 'dark'
          ? 'rgba(255,255,255,0.04)' : '#f1f5f9',
        border: `1px solid ${theme.palette.divider}`,
      }}>
        {sections.map((s, i) => (
          <Button
            key={s.key}
            onClick={() => setActiveSection(i)}
            sx={{
              flex: 1,
              py: 0.8,
              borderRadius: '9px',
              textTransform: 'none',
              fontWeight: 600,
              fontSize: '0.82rem',
              color: activeSection === i
                ? theme.palette.text.primary
                : theme.palette.text.secondary,
              background: activeSection === i
                ? theme.palette.background.paper
                : 'transparent',
              border: activeSection === i
                ? `1px solid ${theme.palette.divider}`
                : '1px solid transparent',
              boxShadow: activeSection === i
                ? '0 1px 4px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.18s ease',
              '&:hover': {
                background: activeSection === i
                  ? theme.palette.background.paper
                  : theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.04)' : '#e8ecf0',
              },
            }}
          >
            {s.label}
          </Button>
        ))}
      </Box>

      {/* ── Section content ── */}
      <Box sx={{
        borderRadius: '16px',
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
        overflow: 'hidden',
        animation: 'fadeIn 0.2s ease',
        '@keyframes fadeIn': {
          from: { opacity: 0, transform: 'translateY(6px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
      }}>

        {/* Section 0 — Intro */}
        {activeSection === 0 && (
          <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Typography sx={{
              fontSize: '0.75rem', fontWeight: 700,
              color: theme.palette.text.secondary,
              textTransform: 'uppercase', letterSpacing: '0.8px', mb: 2,
            }}>
              Introduction
            </Typography>
            <Typography sx={{
              fontSize: '1rem', lineHeight: 1.8,
              color: theme.palette.text.primary, mb: 3,
            }}>
              {content.intro}
            </Typography>
            {content.sections.map((s, i) => (
              <Box key={i} sx={{
                mb: 2.5, p: 2,
                borderRadius: '10px',
                background: theme.palette.mode === 'dark'
                  ? 'rgba(255,255,255,0.03)' : '#f8fafc',
                border: `1px solid ${theme.palette.divider}`,
              }}>
                <Typography sx={{
                  fontWeight: 700, fontSize: '0.9rem',
                  color: theme.palette.text.primary, mb: 0.8,
                }}>
                  {s.title}
                </Typography>
                <Typography sx={{
                  fontSize: '0.85rem', lineHeight: 1.75,
                  color: theme.palette.text.secondary,
                }}>
                  {s.content}
                </Typography>
              </Box>
            ))}
          </Box>
        )}

        {/* Section 1 — Concepts (same as intro sections but styled differently) */}
        {activeSection === 1 && (
          <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Typography sx={{
              fontSize: '0.75rem', fontWeight: 700,
              color: theme.palette.text.secondary,
              textTransform: 'uppercase', letterSpacing: '0.8px', mb: 2,
            }}>
              Key Concepts
            </Typography>
            {content.sections.map((s, i) => (
              <Box key={i} sx={{
                mb: 2, display: 'flex', gap: 2, alignItems: 'flex-start',
              }}>
                {/* Step number */}
                <Box sx={{
                  width: 28, height: 28, borderRadius: '50%', flexShrink: 0,
                  border: `1px solid ${theme.palette.divider}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem', fontWeight: 700,
                  color: theme.palette.text.secondary,
                }}>
                  {i + 1}
                </Box>
                <Box>
                  <Typography sx={{
                    fontWeight: 700, fontSize: '0.9rem',
                    color: theme.palette.text.primary, mb: 0.5,
                  }}>
                    {s.title}
                  </Typography>
                  <Typography sx={{
                    fontSize: '0.85rem', lineHeight: 1.75,
                    color: theme.palette.text.secondary,
                  }}>
                    {s.content}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {/* Section 2 — Practice */}
        {activeSection === 2 && (
          <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Typography sx={{
              fontSize: '0.75rem', fontWeight: 700,
              color: theme.palette.text.secondary,
              textTransform: 'uppercase', letterSpacing: '0.8px', mb: 2,
            }}>
              Practice Projects
            </Typography>
            {content.practice.map((p, i) => (
              <Box key={i} sx={{
                mb: 1.5, p: 2, borderRadius: '10px',
                border: `1px solid ${theme.palette.divider}`,
                background: theme.palette.background.paper,
                display: 'flex', alignItems: 'flex-start', gap: 1.5,
                transition: 'border-color 0.18s ease',
                '&:hover': { borderColor: theme.palette.text.secondary },
              }}>
                <Typography sx={{
                  fontSize: '0.8rem', fontWeight: 700, mt: 0.1,
                  color: theme.palette.text.secondary,
                  minWidth: 20,
                }}>
                  {String(i + 1).padStart(2, '0')}
                </Typography>
                <Typography sx={{
                  fontSize: '0.88rem', lineHeight: 1.65,
                  color: theme.palette.text.primary,
                }}>
                  {p}
                </Typography>
              </Box>
            ))}
          </Box>
        )}

        {/* Section 3 — Resources / Extras */}
        {activeSection === 3 && (
          <Box sx={{ p: { xs: 2.5, sm: 3.5 } }}>
            <Typography sx={{
              fontSize: '0.75rem', fontWeight: 700,
              color: theme.palette.text.secondary,
              textTransform: 'uppercase', letterSpacing: '0.8px', mb: 2,
            }}>
              Learning Resources
            </Typography>
            {content.extras.map((e, i) => (
              <Box
                key={i}
                component="a"
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  mb: 1.5, p: 2, borderRadius: '10px',
                  border: `1px solid ${theme.palette.divider}`,
                  background: theme.palette.background.paper,
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'space-between',
                  textDecoration: 'none',
                  transition: 'all 0.18s ease',
                  '&:hover': {
                    borderColor: theme.palette.text.secondary,
                    background: theme.palette.mode === 'dark'
                      ? 'rgba(255,255,255,0.04)' : '#f8fafc',
                  },
                }}
              >
                <Typography sx={{
                  fontSize: '0.88rem', fontWeight: 600,
                  color: theme.palette.text.primary,
                }}>
                  {e.label}
                </Typography>
                <NextIcon sx={{ fontSize: '1rem', color: theme.palette.text.secondary }} />
              </Box>
            ))}
          </Box>
        )}
      </Box>

      {/* ── Next / Prev section buttons ── */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, gap: 2 }}>
        <Button
          onClick={() => setActiveSection(p => Math.max(0, p - 1))}
          disabled={activeSection === 0}
          sx={{
            textTransform: 'none', fontWeight: 600,
            fontSize: '0.85rem', px: 2.5, py: 1,
            borderRadius: '10px',
            border: `1px solid ${theme.palette.divider}`,
            color: theme.palette.text.secondary,
            background: theme.palette.background.paper,
            '&:hover': { background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9' },
            '&:disabled': { opacity: 0.4 },
          }}
        >
          ← Previous
        </Button>
        <Button
          onClick={() => setActiveSection(p => Math.min(3, p + 1))}
          disabled={activeSection === 3}
          sx={{
            textTransform: 'none', fontWeight: 600,
            fontSize: '0.85rem', px: 2.5, py: 1,
            borderRadius: '10px',
            border: `1px solid ${theme.palette.divider}`,
            color: theme.palette.text.primary,
            background: theme.palette.background.paper,
            '&:hover': { background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f1f5f9' },
            '&:disabled': { opacity: 0.4 },
          }}
        >
          Next →
        </Button>
      </Box>

    </Box>
  );
};

export default TopicLearning;