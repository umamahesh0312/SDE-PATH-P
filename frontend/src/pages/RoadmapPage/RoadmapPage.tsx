// src/pages/RoadmapPage/RoadmapPage.tsx — REPLACE ENTIRE FILE
// New design:
// 1. Landing card — course title + description + "View Roadmap" button
// 2. Click "View Roadmap" → tree expands below the card
// 3. Tree: vertical lines + MUI checkboxes + Start→ navigation
// 4. White cards, clean borders, matches light/dark theme

import React, { useState, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Box, Typography, Button, useTheme } from '@mui/material';
import {
  ArrowBack as BackIcon,
  CheckBoxOutlineBlank as UncheckedIcon,
  CheckBox as CheckedIcon,
  ChevronRight as ChevronRightIcon,
  ExpandMore as ExpandMoreIcon,
  ArrowForward as ArrowForwardIcon,
  AccountTree as AccountTreeOutlined,
  CloudQueue as CloudOutlined,
  Inventory as StorageOutlined,
  WebOutlined as FrontendIcon,
  TableChartOutlined as DatabaseIcon,
  CodeOutlined as CodeIcon,
  BrushOutlined as DesignIcon,
  SchoolOutlined as LearnIcon,
  BuildOutlined as BuildIcon,
  SecurityOutlined as SecurityIcon,
  PhoneAndroidOutlined as MobileIcon,
  DataObjectOutlined as DataIcon,
  PrecisionManufacturingOutlined as AIIcon,
  BarChartOutlined as AnalyticsIcon,
  SettingsOutlined as SettingsIcon,
} from '@mui/icons-material';
import { roadmaps } from '../../data/roadmaps';
import type { RoadmapNode } from '../../data/roadmaps';

// ── Stage label → MUI icon map ────────────────────────────
const stageIconMap: Record<string, React.ElementType> = {
  'Frontend':                  FrontendIcon,
  'Backend':                   StorageOutlined,
  'Database':                  DatabaseIcon,
  'DevOps':                    CloudOutlined,
  'Programming Basics':        CodeIcon,
  'Arrays & Strings':          DataIcon,
  'Linked Lists':              AccountTreeOutlined,
  'Stacks & Queues':           BuildIcon,
  'Trees':                     AccountTreeOutlined,
  'Graphs':                    AccountTreeOutlined,
  'Dynamic Programming':       LearnIcon,
  'Fundamentals':              LearnIcon,
  'Databases':                 DatabaseIcon,
  'Scalability':               CloudOutlined,
  'Distributed Systems':       CloudOutlined,
  'Real World Design':         BuildIcon,
  'Math Foundations':          LearnIcon,
  'Python for ML':             CodeIcon,
  'Core Algorithms':           SettingsIcon,
  'Neural Networks':           AIIcon,
  'MLOps':                     SettingsIcon,
  'Linux Basics':              CodeIcon,
  'Containers':                CloudOutlined,
  'Orchestration':             SettingsIcon,
  'Cloud Platforms':           CloudOutlined,
  'CI/CD':                     BuildIcon,
  'Graph Algorithms':          AccountTreeOutlined,
  'String Algorithms':         CodeIcon,
  'Computational Geometry':    DesignIcon,
  'Optimization':              SettingsIcon,
  'JS Fundamentals':           CodeIcon,
  'React Core':                FrontendIcon,
  'React Hooks':               BuildIcon,
  'State Management':          StorageOutlined,
  'Performance & Testing':     SettingsIcon,
  'Networking Basics':         CloudOutlined,
  'Cryptography':              SecurityIcon,
  'Web Security':              SecurityIcon,
  'Ethical Hacking':           SecurityIcon,
  'Secure Coding':             CodeIcon,
  'SQL Basics':                DatabaseIcon,
  'Advanced SQL':              DatabaseIcon,
  'Database Design':           DatabaseIcon,
  'NoSQL':                     StorageOutlined,
  'Performance':               SettingsIcon,
  'React Native Basics':       MobileIcon,
  'Navigation':                AccountTreeOutlined,
  'State & Data':              StorageOutlined,
  'Native Features':           MobileIcon,
  'Deployment':                CloudOutlined,
  'Recon & Scanning':          SecurityIcon,
  'Web Vulnerabilities':       SecurityIcon,
  'Exploitation':              SecurityIcon,
  'Post Exploitation':         SecurityIcon,
  'Reporting':                 DataIcon,
  'Core Concepts':             LearnIcon,
  'Communication':             CloudOutlined,
  'Service Mesh':              AccountTreeOutlined,
  'Data Management':           DatabaseIcon,
  'Observability':             AnalyticsIcon,
  'ML Recap':                  LearnIcon,
  'Deep Learning Basics':      AIIcon,
  'Frameworks':                BuildIcon,
  'Advanced Models':           AIIcon,
  'Production AI':             SettingsIcon,
  'SQL & Python':              CodeIcon,
  'Data Pipelines':            DataIcon,
  'Big Data':                  AnalyticsIcon,
  'Data Warehousing':          DatabaseIcon,
  'Visualization':             AnalyticsIcon,
  'IaC Basics':                LearnIcon,
  'Terraform':                 BuildIcon,
  'Ansible':                   SettingsIcon,
  'Cloud Automation':          CloudOutlined,
  'GitOps':                    CodeIcon,
};

const DefaultStageIcon = BuildIcon;

// ── TopicNode ─────────────────────────────────────────────
// Single topic row with checkbox + label + Start→ button
interface TopicNodeProps {
  node: RoadmapNode;
  done: boolean;
  onToggle: () => void;
  onLearn: () => void;
}

const TopicNode: React.FC<TopicNodeProps> = ({ node, done, onToggle, onLearn }) => {
  const theme = useTheme();

  return (
    <Box sx={{
      display: 'flex',
      alignItems: 'center',
      py: 0.6,
      px: 1.5,
      borderRadius: '8px',
      transition: 'background 0.15s',
      '&:hover': {
        background: theme.palette.mode === 'dark'
          ? 'rgba(255,255,255,0.03)' : '#f8fafc',
      },
    }}>

      {/* Horizontal connector */}
      <Box sx={{
        width: 20, height: '1px',
        background: theme.palette.divider,
        flexShrink: 0, mr: 1,
      }} />

      {/* MUI Checkbox */}
      <Box onClick={onToggle} sx={{ cursor: 'pointer', display: 'flex', mr: 1, flexShrink: 0 }}>
        {done
          ? <CheckedIcon sx={{ fontSize: '1.1rem', color: theme.palette.text.primary }} />
          : <UncheckedIcon sx={{ fontSize: '1.1rem', color: theme.palette.action.disabled }} />
        }
      </Box>

      {/* Topic label */}
      <Typography
        onClick={onToggle}
        sx={{
          flex: 1,
          fontSize: '0.88rem',
          fontWeight: 500,
          color: done ? theme.palette.text.disabled : theme.palette.text.primary,
          textDecoration: done ? 'line-through' : 'none',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'color 0.15s',
        }}
      >
        {node.label}
      </Typography>

      {/* Start → button */}
      {node.resourceId && (
        <Box
          onClick={onLearn}
          sx={{
            display: 'flex', alignItems: 'center', gap: 0.2,
            fontSize: '0.72rem', fontWeight: 600,
            color: theme.palette.text.secondary,
            cursor: 'pointer',
            px: 1, py: 0.3,
            borderRadius: '6px',
            border: `1px solid ${theme.palette.divider}`,
            userSelect: 'none',
            flexShrink: 0,
            transition: 'all 0.15s',
            '&:hover': {
              borderColor: theme.palette.text.primary,
              color: theme.palette.text.primary,
              background: theme.palette.mode === 'dark'
                ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
            },
          }}
        >
          Start
          <ChevronRightIcon sx={{ fontSize: '0.8rem' }} />
        </Box>
      )}
    </Box>
  );
};

// ── StageNode ─────────────────────────────────────────────
// White card per stage — click header to expand/collapse topics
interface StageNodeProps {
  node: RoadmapNode;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  doneTopics: Record<string, boolean>;
  onToggleTopic: (id: string) => void;
  onLearnTopic: (resourceId: string) => void;
}

const StageNode: React.FC<StageNodeProps> = ({
  node, index, isOpen, onToggle,
  doneTopics, onToggleTopic, onLearnTopic,
}) => {
  const theme = useTheme();
  const StageIcon = stageIconMap[node.label] || DefaultStageIcon;
  const doneCount   = node.children?.filter(c => doneTopics[c.id]).length || 0;
  const totalTopics = node.children?.length || 0;
  const allDone     = totalTopics > 0 && doneCount === totalTopics;

  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>

      {/* Left vertical line + step number circle */}
      <Box sx={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', mr: 2, flexShrink: 0,
      }}>
        {/* Step circle */}
        <Box sx={{
          width: 32, height: 32,
          borderRadius: '50%',
          border: `1.5px solid`,
          borderColor: allDone
            ? theme.palette.text.primary
            : isOpen
            ? theme.palette.text.secondary
            : theme.palette.divider,
          background: allDone
            ? theme.palette.text.primary
            : theme.palette.background.paper,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'all 0.2s ease',
          zIndex: 1,
        }}>
          {allDone
            ? <CheckedIcon sx={{ fontSize: '1rem', color: theme.palette.background.paper }} />
            : <Typography sx={{
                fontSize: '0.75rem', fontWeight: 700,
                color: isOpen
                  ? theme.palette.text.primary
                  : theme.palette.text.secondary,
              }}>
                {String(index + 1).padStart(2, '0')}
              </Typography>
          }
        </Box>

        {/* Vertical line below circle — only if not last */}
        {isOpen && node.children && (
          <Box sx={{
            width: '1px', flex: 1, minHeight: 20,
            background: theme.palette.divider,
            mt: 0.5,
          }} />
        )}
      </Box>

      {/* Stage card */}
      <Box sx={{ flex: 1, mb: 2 }}>

        {/* Stage header — clickable */}
        <Box
          onClick={onToggle}
          sx={{
            display: 'flex', alignItems: 'center', gap: 1.5,
            p: 2,
            borderRadius: '12px',
            background: theme.palette.background.paper,
            border: `1px solid`,
            borderColor: isOpen
              ? theme.palette.text.secondary
              : theme.palette.divider,
            cursor: 'pointer',
            userSelect: 'none',
            boxShadow: isOpen
              ? '0 4px 16px rgba(0,0,0,0.07)'
              : '0 1px 4px rgba(0,0,0,0.04)',
            transition: 'all 0.2s ease',
            '&:hover': {
              borderColor: theme.palette.text.secondary,
              boxShadow: '0 4px 16px rgba(0,0,0,0.07)',
            },
          }}
        >
          {/* Stage MUI icon */}
          <Box sx={{
            width: 36, height: 36,
            borderRadius: '9px',
            background: theme.palette.mode === 'dark'
              ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <StageIcon sx={{ fontSize: '1.1rem', color: theme.palette.text.secondary }} />
          </Box>

          {/* Stage label + progress */}
          <Box sx={{ flex: 1 }}>
            <Typography sx={{
              fontSize: '0.95rem', fontWeight: 700,
              color: theme.palette.text.primary, lineHeight: 1.2,
            }}>
              {node.label}
            </Typography>
            <Typography sx={{
              fontSize: '0.72rem',
              color: theme.palette.text.secondary, mt: 0.3,
            }}>
              {doneCount}/{totalTopics} completed
            </Typography>
          </Box>

          {/* Expand arrow */}
          {isOpen
            ? <ExpandMoreIcon sx={{ color: theme.palette.text.secondary, fontSize: '1.2rem' }} />
            : <ChevronRightIcon sx={{ color: theme.palette.text.secondary, fontSize: '1.2rem' }} />
          }
        </Box>

        {/* Topics list — shown when stage is open */}
        {isOpen && node.children && (
          <Box sx={{
            mt: 0.5,
            borderRadius: '0 0 12px 12px',
            border: `1px solid ${theme.palette.divider}`,
            borderTop: 'none',
            background: theme.palette.background.paper,
            overflow: 'hidden',
            animation: 'dropIn 0.2s ease',
            '@keyframes dropIn': {
              from: { opacity: 0, transform: 'translateY(-4px)' },
              to:   { opacity: 1, transform: 'translateY(0)' },
            },
            // Left vertical connecting line inside topics
            borderLeft: `3px solid ${theme.palette.divider}`,
            ml: 2,
          }}>
            {node.children.map(topic => (
              <TopicNode
                key={topic.id}
                node={topic}
                done={doneTopics[topic.id] || false}
                onToggle={() => onToggleTopic(topic.id)}
                onLearn={() => topic.resourceId && onLearnTopic(topic.resourceId)}
              />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
};

// ── Main RoadmapPage ──────────────────────────────────────
const RoadmapPage: React.FC = () => {
  const theme    = useTheme();
  const { courseId } = useParams<{ courseId: string }>();
  const location     = useLocation();
  const navigate     = useNavigate();
  const course       = location.state?.course;

  // showTree — false = show landing card, true = show roadmap tree
  const [showTree,   setShowTree]   = useState(false);
  const [openStages, setOpenStages] = useState<Record<string, boolean>>({});
  const [doneTopics, setDoneTopics] = useState<Record<string, boolean>>({});

  const toggleStage = useCallback((id: string) => {
    setOpenStages(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const toggleTopic = useCallback((id: string) => {
    setDoneTopics(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const goToLearn = useCallback((resourceId: string) => {
    navigate(`/learn/${resourceId}`, { state: { from: 'roadmap' } });
  }, [navigate]);

  const roadmap = courseId ? roadmaps[courseId] : null;

  if (!roadmap) {
    return (
      <Box sx={{ p: 6, textAlign: 'center' }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 700 }}>
          Roadmap not found.
        </Typography>
        <Button
          onClick={() => navigate('/start-journey')}
          sx={{
            textTransform: 'none', fontWeight: 600,
            background: '#0c5acf', color: '#fff',
            borderRadius: '10px', px: 3, py: 1,
            '&:hover': { background: '#0a4db5' },
          }}
        >
          Back to Courses
        </Button>
      </Box>
    );
  }

  const root         = roadmap.root;
  const totalStages  = root.children?.length || 0;
  const totalTopics  = root.children?.reduce((a, s) => a + (s.children?.length || 0), 0) || 0;
  const completedCount = Object.values(doneTopics).filter(Boolean).length;

  return (
    <Box sx={{
      fontFamily: "'DM Sans','Segoe UI',sans-serif",
      px: { xs: 2, sm: 4 },
      py: 4,
      minHeight: '100vh',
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
        Back to Journeys
      </Button>

      {/* ── Landing card — shown before tree opens ── */}
      {!showTree && (
        <Box sx={{
          borderRadius: '20px',
          background: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
          overflow: 'hidden',
          animation: 'fadeUp 0.3s ease',
          '@keyframes fadeUp': {
            from: { opacity: 0, transform: 'translateY(12px)' },
            to:   { opacity: 1, transform: 'translateY(0)' },
          },
        }}>

          {/* Top accent bar */}
          <Box sx={{ height: 5, background: 'linear-gradient(90deg, #0c5acf, #4f8ef7)' }} />

          <Box sx={{ p: { xs: 3, sm: 4.5 } }}>

            {/* LEARNING PATH badge */}
            <Box sx={{
              display: 'inline-flex', alignItems: 'center', gap: 0.8,
              px: 1.5, py: 0.5,
              borderRadius: '999px',
              border: `1px solid ${theme.palette.divider}`,
              mb: 3,
            }}>
              <Box sx={{
                width: 7, height: 7, borderRadius: '50%',
                background: '#0c5acf',
              }} />
              <Typography sx={{
                fontSize: '0.72rem', fontWeight: 700,
                color: theme.palette.text.secondary,
                letterSpacing: '0.8px',
                textTransform: 'uppercase',
              }}>
                Learning Path
              </Typography>
            </Box>

            {/* Course icon + title */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              {course?.icon && (
                <Box sx={{
                  width: 56, height: 56, borderRadius: '14px',
                  background: theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.06)' : '#f1f5f9',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '1.8rem',
                  flexShrink: 0,
                }}>
                  {course.icon}
                </Box>
              )}
              <Typography variant="h4" sx={{
                fontWeight: 800,
                fontSize: { xs: '1.6rem', sm: '2rem' },
                color: theme.palette.text.primary,
                letterSpacing: '-0.5px',
                lineHeight: 1.2,
              }}>
                {root.label}
              </Typography>
            </Box>

            {/* Description */}
            <Typography sx={{
              fontSize: '0.95rem',
              color: theme.palette.text.secondary,
              lineHeight: 1.8,
              mb: 4,
              maxWidth: 520,
            }}>
              {root.description}
            </Typography>

            {/* Stats row — stages + topics */}
            <Box sx={{
              display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap',
            }}>
              {[
                { value: totalStages,    label: 'Stages' },
                { value: totalTopics,    label: 'Topics' },
                { value: completedCount, label: 'Completed' },
              ].map(stat => (
                <Box key={stat.label} sx={{
                  px: 2.5, py: 1.5,
                  borderRadius: '12px',
                  border: `1px solid ${theme.palette.divider}`,
                  background: theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.04)' : '#f8fafc',
                  textAlign: 'center',
                  minWidth: 80,
                }}>
                  <Typography sx={{
                    fontWeight: 800, fontSize: '1.4rem',
                    color: theme.palette.text.primary, lineHeight: 1.2,
                  }}>
                    {stat.value}
                  </Typography>
                  <Typography sx={{
                    fontSize: '0.72rem', fontWeight: 600,
                    color: theme.palette.text.secondary,
                    textTransform: 'uppercase', letterSpacing: '0.5px', mt: 0.3,
                  }}>
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* View Roadmap CTA button */}
            <Button
              fullWidth
              endIcon={<ArrowForwardIcon />}
              onClick={() => setShowTree(true)}
              sx={{
                py: 1.6,
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.95rem',
                textTransform: 'none',
                background: 'linear-gradient(135deg, #0c5acf, #4f8ef7)',
                color: '#fff',
                boxShadow: '0 8px 24px rgba(12,90,207,0.3)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #0a4db5, #3d7ee6)',
                  boxShadow: '0 12px 28px rgba(12,90,207,0.4)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              View Roadmap
            </Button>
          </Box>
        </Box>
      )}

      {/* ── Roadmap Tree — shown after View Roadmap clicked ── */}
      {showTree && (
        <Box sx={{
          animation: 'fadeUp 0.3s ease',
          '@keyframes fadeUp': {
            from: { opacity: 0, transform: 'translateY(10px)' },
            to:   { opacity: 1, transform: 'translateY(0)' },
          },
        }}>

          {/* Tree header — course title + back to card button */}
          <Box sx={{
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between', mb: 4,
            pb: 2.5,
            borderBottom: `1px solid ${theme.palette.divider}`,
          }}>
            <Box>
              <Typography variant="h5" sx={{
                fontWeight: 800, letterSpacing: '-0.3px',
                color: theme.palette.text.primary,
              }}>
                {root.label}
              </Typography>
              <Typography sx={{
                fontSize: '0.8rem', color: theme.palette.text.secondary, mt: 0.4,
              }}>
                {completedCount}/{totalTopics} topics completed
              </Typography>
            </Box>

            {/* Back to card */}
            <Button
              onClick={() => setShowTree(false)}
              sx={{
                textTransform: 'none', fontWeight: 600,
                fontSize: '0.82rem',
                color: theme.palette.text.secondary,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: '9px', px: 2, py: 0.8,
                '&:hover': {
                  background: theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.05)' : '#f1f5f9',
                },
              }}
            >
              ← Overview
            </Button>
          </Box>

          {/* Stage cards */}
          {root.children?.map((stage, idx) => (
            <StageNode
              key={stage.id}
              node={stage}
              index={idx}
              isOpen={openStages[stage.id] || false}
              onToggle={() => toggleStage(stage.id)}
              doneTopics={doneTopics}
              onToggleTopic={toggleTopic}
              onLearnTopic={goToLearn}
            />
          ))}
        </Box>
      )}

    </Box>
  );
};

export default RoadmapPage;