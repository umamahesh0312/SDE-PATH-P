import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, TextField, Menu, Radio, RadioGroup, FormControlLabel, useTheme } from '@mui/material';
import { ArrowForward as ArrowIcon, Search as SearchIcon, FilterList as FilterIcon, ArrowBack as BackIcon,
  // ── Icons replacing emojis ──
  Extension as DsaIcon,
  Architecture as SystemDesignIcon,
  Bolt as FullStackIcon,
  SmartToy as MLIcon,
  Cloud as CloudIcon,
  BiotechOutlined as AlgoIcon,
  WebAsset as ReactIcon,
  Shield as SecurityIcon,
  Storage as DbIcon,
  PhoneAndroid as MobileIcon,
  Lock as WebSecIcon,
  AccountTree as MicroIcon,
  Psychology as AIIcon,
  BarChart as DataIcon,
  Settings as DevOpsIcon,
  // ── Card detail icons ──
  Groups as LearnersIcon,
  CheckCircleOutline as NoPrereqIcon,
  PushPin as PrereqIcon,
} from '@mui/icons-material';

// ── Map courseId → MUI icon component ──
const courseIconMap: Record<string, React.ElementType> = {
  'dsa':               DsaIcon,
  'system-design':     SystemDesignIcon,
  'fullstack':         FullStackIcon,
  'ml-fundamentals':   MLIcon,
  'cloud-devops':      CloudIcon,
  'advanced-algorithms': AlgoIcon,
  'react-frontend':    ReactIcon,
  'cybersecurity':     SecurityIcon,
  'db-engineering':    DbIcon,
  'mobile-dev':        MobileIcon,
  'web-security':      WebSecIcon,
  'microservices':     MicroIcon,
  'ai-deep-learning':  AIIcon,
  'data-engineering':  DataIcon,
  'devops-infra':      DevOpsIcon,
};

const journeys = [
  {
    courseId: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Master the fundamentals of DSA. Build strong problem-solving skills for coding interviews.',
    difficulty: 'Beginner',
    duration: '8 weeks',
    hoursPerDay: '1 hr/day',
    modules: 24,
    learners: '18.4k',
    prerequisites: 'No prerequisites',
    badge: 'Most Popular',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'system-design',
    title: 'System Design',
    description: 'Learn to design scalable systems. Understand distributed systems, databases, and architecture.',
    difficulty: 'Advanced',
    duration: '10 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 18,
    learners: '9.2k',
    prerequisites: 'Requires: DSA basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'fullstack',
    title: 'Full Stack Development',
    description: 'End-to-end web development. Frontend, backend, databases, deployment and everything in between.',
    difficulty: 'Intermediate',
    duration: '12 weeks',
    hoursPerDay: '2 hrs/day',
    modules: 32,
    learners: '24.1k',
    prerequisites: 'Requires: HTML/CSS basics',
    badge: 'Top Rated',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'ml-fundamentals',
    title: 'Machine Learning Fundamentals',
    description: 'Introduction to ML concepts. Explore algorithms, neural networks, and practical applications.',
    difficulty: 'Intermediate',
    duration: '10 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 20,
    learners: '12.7k',
    prerequisites: 'Requires: Python basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'cloud-devops',
    title: 'Cloud & DevOps',
    description: 'Cloud computing essentials. AWS, Docker, Kubernetes, CI/CD pipelines and deployment strategies.',
    difficulty: 'Intermediate',
    duration: '8 weeks',
    hoursPerDay: '1 hr/day',
    modules: 22,
    learners: '8.5k',
    prerequisites: 'Requires: Linux basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'advanced-algorithms',
    title: 'Advanced Algorithms',
    description: 'Deep dive into complex algorithms. Master graph algorithms, dynamic programming, and optimization.',
    difficulty: 'Advanced',
    duration: '12 weeks',
    hoursPerDay: '2 hrs/day',
    modules: 28,
    learners: '5.9k',
    prerequisites: 'Requires: DSA mastery',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'react-frontend',
    title: 'React & Frontend Engineering',
    description: 'Build modern, performant UIs with React. State management, hooks, testing, and production patterns.',
    difficulty: 'Intermediate',
    duration: '9 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 26,
    learners: '21.3k',
    prerequisites: 'Requires: JS fundamentals',
    badge: 'Trending',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'cybersecurity',
    title: 'Cybersecurity Essentials',
    description: 'Understand threats, vulnerabilities, and defenses. Ethical hacking, cryptography, and secure coding.',
    difficulty: 'Intermediate',
    duration: '10 weeks',
    hoursPerDay: '1 hr/day',
    modules: 21,
    learners: '7.1k',
    prerequisites: 'Requires: Networking basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'db-engineering',
    title: 'Database Engineering',
    description: 'Master SQL, NoSQL, indexing, query optimization, and database design at scale.',
    difficulty: 'Beginner',
    duration: '6 weeks',
    hoursPerDay: '1 hr/day',
    modules: 16,
    learners: '13.8k',
    prerequisites: 'No prerequisites',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Build iOS and Android apps with React Native. From prototype to production-ready deployment.',
    difficulty: 'Intermediate',
    duration: '11 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 24,
    learners: '10.2k',
    prerequisites: 'Requires: React basics',
    badge: 'New',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'web-security',
    title: 'Web Security & Penetration Testing',
    description: 'Learn offensive security techniques, vulnerability assessment, and ethical hacking practices.',
    difficulty: 'Advanced',
    duration: '9 weeks',
    hoursPerDay: '2 hrs/day',
    modules: 23,
    learners: '4.3k',
    prerequisites: 'Requires: Networking basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'microservices',
    title: 'Microservices Architecture',
    description: 'Design and implement scalable microservices. Learn service discovery, API gateways, and orchestration.',
    difficulty: 'Advanced',
    duration: '10 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 25,
    learners: '6.8k',
    prerequisites: 'Requires: System Design basics',
    badge: 'Trending',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'ai-deep-learning',
    title: 'AI & Deep Learning',
    description: 'Master neural networks, TensorFlow, and PyTorch. Build production-ready AI applications.',
    difficulty: 'Advanced',
    duration: '12 weeks',
    hoursPerDay: '2.5 hrs/day',
    modules: 30,
    learners: '14.2k',
    prerequisites: 'Requires: ML Fundamentals',
    badge: 'Top Rated',
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'data-engineering',
    title: 'Data Engineering & Analytics',
    description: 'Build data pipelines, work with Big Data technologies, and implement ETL processes.',
    difficulty: 'Intermediate',
    duration: '11 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 27,
    learners: '9.6k',
    prerequisites: 'Requires: SQL basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
  {
    courseId: 'devops-infra',
    title: 'DevOps & Infrastructure as Code',
    description: 'Master Terraform, Ansible, and infrastructure automation. Deploy with confidence at scale.',
    difficulty: 'Intermediate',
    duration: '8 weeks',
    hoursPerDay: '1.5 hrs/day',
    modules: 20,
    learners: '7.9k',
    prerequisites: 'Requires: Linux & Docker basics',
    badge: null,
    accent: 'linear-gradient(135deg, #0c5acf, #0c5acf)',
    accentColor: '#0c5acf',
  },
];

const difficultyConfig: Record<string, { bg: string; color: string; dot: string }> = {
  Beginner:     { bg: '#e8f5e9', color: '#2e7d32', dot: '#43a047' },
  Intermediate: { bg: '#fff8e1', color: '#e65100', dot: '#fb8c00' },
  Advanced:     { bg: '#fce4ec', color: '#b71c1c', dot: '#e53935' },
};

const badgeStyle: Record<string, { bg: string; color: string }> = {
  'Most Popular': { bg: '#fff3e0', color: '#e65100' },
  'Top Rated':    { bg: '#e3f2fd', color: '#1565c0' },
  'Trending':     { bg: '#fce4ec', color: '#c2185b' },
  'New':          { bg: '#e8f5e9', color: '#2e7d32' },
};

const StartJourney: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [filterAnchor, setFilterAnchor] = useState<null | HTMLElement>(null);
  const [filters, setFilters] = useState({ difficulty: '', duration: '', pace: '' });
  const [pendingFilters, setPendingFilters] = useState({ difficulty: '', duration: '', pace: '' });

  const uniqueDifficulties = [...new Set(journeys.map(j => j.difficulty))];
  const uniqueDurations    = [...new Set(journeys.map(j => j.duration))].sort();
  const uniquePaces        = [...new Set(journeys.map(j => j.hoursPerDay))].sort();

  const filtered = journeys.filter(j => {
    const matchesSearch =
      j.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filters.difficulty === '' || filters.difficulty === j.difficulty;
    const matchesDuration   = filters.duration === ''   || filters.duration === j.duration;
    const matchesPace       = filters.pace === ''       || filters.pace === j.hoursPerDay;
    return matchesSearch && matchesDifficulty && matchesDuration && matchesPace;
  }).sort((a, b) => {
    const badgePriority: Record<string, number> = { 'Trending': 0, 'Top Rated': 1, 'Most Popular': 2, 'New': 3 };
    return (badgePriority[a.badge || ''] ?? 999) - (badgePriority[b.badge || ''] ?? 999);
  });

  return (
    <Box sx={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif" }}>

      {/* ── Header ── */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
          <Box sx={{
            width: 6, height: 36, borderRadius: 3,
            background: 'linear-gradient(180deg, #e94560, #ff6b9d)',
          }} />
          <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: '-0.5px', color: theme.palette.text.primary }}>
            Start Your Learning Journey
          </Typography>
        </Box>
        <Typography variant="body1" sx={{ color: theme.palette.text.secondary, maxWidth: 620, pl: '22px', lineHeight: 1.7 }}>
          Choose a structured learning path built for software engineers. Each journey includes
          modules, quizzes, real-world projects, and a clear time commitment.
        </Typography>
      </Box>

      {/* ── Filter & Search Bar ── */}
      <Box sx={{ mb: 3, display: 'flex', gap: 2, alignItems: 'center' }}>
        <TextField
          placeholder="Search courses..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          size="small"
          sx={{
            flex: 1, minWidth: 300,
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              backgroundColor: theme.palette.background.paper,
              fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
              transition: 'all 0.3s ease',
              '&:hover fieldset': { borderColor: '#0c5acf', boxShadow: '0 10px 12px rgba(90,94,100,0.15)' },
              '&.Mui-focused fieldset': { borderColor: '#0c5acf', boxShadow: '0 10px 20px rgba(83,97,130,0.25)' },
            },
            '& .MuiOutlinedInput-input': {
              fontSize: '0.9rem', color: theme.palette.text.primary, py: 1,
              '&::placeholder': { color: theme.palette.text.secondary, opacity: 1 },
            },
          }}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: theme.palette.text.secondary, fontSize: '1.2rem' }} />,
          }}
        />
        <Button
          onClick={(e) => { setPendingFilters(filters); setFilterAnchor(e.currentTarget); }}
          startIcon={<FilterIcon />}
          sx={{
            px: 2.5, py: 1, borderRadius: '12px', fontWeight: 600,
            fontSize: '0.9rem', textTransform: 'none', whiteSpace: 'nowrap',
            border: filterAnchor ? '2px solid #0c5acf' : `2px solid ${theme.palette.divider}`,
            background: theme.palette.background.paper,
            color: filterAnchor ? '#0c5acf' : theme.palette.text.secondary,
            transition: 'all 0.2s ease',
            '&:hover': { borderColor: '#0c5acf', background: theme.palette.mode === 'dark' ? 'rgba(12,90,207,0.08)' : '#f8fafc' },
          }}
        >
          Filters
        </Button>
      </Box>

      {/* ── Results Counter ── */}
      <Box sx={{ mb: 4, color: theme.palette.text.secondary, fontSize: '1rem', fontWeight: 500 }}>
        Showing <Typography component="span" sx={{ color: '#e94560', fontWeight: 700, fontSize: '1.2rem', display: 'inline-block' }}>{filtered.length}</Typography> {' '}
        course{filtered.length !== 1 ? 's' : ''}
      </Box>

      {/* ── Filter Menu ── */}
      <Menu
        anchorEl={filterAnchor}
        open={Boolean(filterAnchor)}
        onClose={() => setFilterAnchor(null)}
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '12px',
            boxShadow: '0 10px 32px rgba(0,0,0,0.12)',
            minWidth: { xs: 'calc(100vw - 32px)', sm: 320 },
            maxHeight: { xs: 'calc(100vh - 120px)', sm: 'none' },
            overflowY: { xs: 'auto', sm: 'visible' },
            p: { xs: 1.5, sm: 2 },
            backgroundColor: theme.palette.background.paper,
          },
        }}
      >
        <Box sx={{ display: 'flex', mb: 1.5, pb: 1.5, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Button
            startIcon={<BackIcon />}
            onClick={() => setFilterAnchor(null)}
            sx={{
              textTransform: 'none', fontWeight: 600, fontSize: '0.85rem',
              color: theme.palette.text.primary, padding: '4px 8px',
              '&:hover': { background: 'transparent', color: '#0c5acf' },
            }}
          >
            Back
          </Button>
        </Box>
        <Box sx={{ p: { xs: 0.5, sm: 1 }, maxHeight: '400px', overflowY: 'auto' }}>
          {/* Difficulty */}
          <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: theme.palette.text.primary, mb: 1.2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Level of Learning
          </Typography>
          <RadioGroup value={pendingFilters.difficulty} onChange={(e) => setPendingFilters(prev => ({ ...prev, difficulty: e.target.value }))}>
            {uniqueDifficulties.map(d => (
              <FormControlLabel key={d} value={d} control={<Radio size="small" sx={{ '&.Mui-checked': { color: '#0c5acf' } }} />}
                label={<Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>{d}</Typography>}
                sx={{ mb: 0.8 }} />
            ))}
          </RadioGroup>
          <Box sx={{ my: 2, borderTop: `1px solid ${theme.palette.divider}` }} />

          {/* Duration */}
          <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: theme.palette.text.primary, mb: 1.2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Duration
          </Typography>
          <RadioGroup value={pendingFilters.duration} onChange={(e) => setPendingFilters(prev => ({ ...prev, duration: e.target.value }))}>
            {uniqueDurations.map(d => (
              <FormControlLabel key={d} value={d} control={<Radio size="small" sx={{ '&.Mui-checked': { color: '#0c5acf' } }} />}
                label={<Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>{d}</Typography>}
                sx={{ mb: 0.8 }} />
            ))}
          </RadioGroup>
          <Box sx={{ my: 2, borderTop: `1px solid ${theme.palette.divider}` }} />

          {/* Pace */}
          <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: theme.palette.text.primary, mb: 1.2, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Daily Pace
          </Typography>
          <RadioGroup value={pendingFilters.pace} onChange={(e) => setPendingFilters(prev => ({ ...prev, pace: e.target.value }))}>
            {uniquePaces.map(p => (
              <FormControlLabel key={p} value={p} control={<Radio size="small" sx={{ '&.Mui-checked': { color: '#0c5acf' } }} />}
                label={<Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>{p}</Typography>}
                sx={{ mb: 0.8 }} />
            ))}
          </RadioGroup>

          {/* Actions */}
          <Box sx={{ my: 2, borderTop: `2px solid ${theme.palette.divider}`, pt: 2, display: 'flex', gap: 2 }}>
            {(pendingFilters.difficulty !== '' || pendingFilters.duration !== '' || pendingFilters.pace !== '') && (
              <Button size="small" onClick={() => setPendingFilters({ difficulty: '', duration: '', pace: '' })}
                sx={{ textTransform: 'none', fontWeight: 600, fontSize: '0.85rem', color: '#0c5acf', py: 1, flex: 0.8,
                  '&:hover': { background: theme.palette.mode === 'dark' ? 'rgba(12,90,207,0.12)' : '#d9e8ff' } }}>
                Clear
              </Button>
            )}
            <Button fullWidth size="small"
              onClick={() => { setFilters(pendingFilters); setFilterAnchor(null); }}
              sx={{ textTransform: 'none', fontWeight: 700, fontSize: '0.85rem', py: 1,
                background: 'linear-gradient(135deg, #0c5acf, #ff6b9d)', color: '#fff', borderRadius: '8px',
                '&:hover': { background: 'linear-gradient(135deg, #0c5acf, #0c5acf)', boxShadow: '0 5px 12px rgba(0,3,8,0.3)' } }}>
              Apply Filters
            </Button>
          </Box>
        </Box>
      </Menu>

      {/* ── Cards Grid ── */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', lg: 'repeat(3, 1fr)' },
        gap: 3,
      }}>
        {filtered.map((journey, idx) => {
          const dc        = difficultyConfig[journey.difficulty];
          const isHovered = hoveredIdx === idx;
          const bs        = journey.badge ? badgeStyle[journey.badge] : null;

          // MUI icon for this course
          const CourseIcon = courseIconMap[journey.courseId] || FullStackIcon;
          const noPrereq   = journey.prerequisites === 'No prerequisites';

          return (
            <Box
              key={journey.title}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              sx={{
                position: 'relative',
                borderRadius: '18px',
                background: theme.palette.background.paper,
                border: '1.5px solid',
                borderColor: isHovered ? 'transparent' : theme.palette.divider,
                boxShadow: isHovered
                  ? `0 20px 48px rgba(0,0,0,0.13), 0 0 0 2px ${journey.accentColor}33`
                  : '0 2px 12px rgba(0,0,0,0.06)',
                transform: isHovered ? 'translateY(-6px)' : 'translateY(0)',
                transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
              }}
            >
              {/* Accent bar */}
              <Box sx={{ height: isHovered ? 6 : 5, background: journey.accent, transition: 'height 0.3s ease' }} />

              {/* Badge */}
              {journey.badge && bs && (
                <Box sx={{
                  position: 'absolute', top: 18, right: 16,
                  px: 1.2, py: 0.35, borderRadius: '999px',
                  background: bs.bg, color: bs.color,
                  fontSize: '0.7rem', fontWeight: 700,
                  letterSpacing: '0.3px', textTransform: 'uppercase',
                  border: `1px solid ${bs.color}22`,
                }}>
                  {journey.badge}
                </Box>
              )}

              {/* Body */}
              <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>

                {/* MUI Icon + Title */}
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, mb: 1.5 }}>
                  <Box sx={{
                    width: 46, height: 46, borderRadius: '12px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: `${journey.accentColor}12`,
                    flexShrink: 0,
                    transition: 'transform 0.2s ease',
                    ...(isHovered && { transform: 'scale(1.1) rotate(-4deg)' }),
                  }}>
                    <CourseIcon sx={{ fontSize: '1.5rem', color: journey.accentColor }} />
                  </Box>
                  <Typography sx={{
                    fontWeight: 700, fontSize: '1rem',
                    color: theme.palette.text.primary,
                    lineHeight: 1.35, pt: 0.3,
                  }}>
                    {journey.title}
                  </Typography>
                </Box>

                {/* Description */}
                <Typography sx={{
                  fontSize: '0.83rem', color: theme.palette.text.secondary,
                  lineHeight: 1.65, mb: 2.5, flex: 1,
                }}>
                  {journey.description}
                </Typography>

                {/* Stats row */}
                <Box sx={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
                  gap: 1, mb: 2, p: 1.5, borderRadius: '12px',
                  background: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : '#f8fafc',
                  border: `1px solid ${theme.palette.divider}`,
                }}>
                  {[
                    { label: 'Duration', value: journey.duration },
                    { label: 'Pace',     value: journey.hoursPerDay },
                    { label: 'Modules',  value: `${journey.modules} mod` },
                  ].map(stat => (
                    <Box key={stat.label} sx={{ textAlign: 'center' }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.82rem', color: theme.palette.text.primary }}>
                        {stat.value}
                      </Typography>
                      <Typography sx={{ fontSize: '0.68rem', color: theme.palette.text.secondary, fontWeight: 500 }}>
                        {stat.label}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                {/* Difficulty + learners */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', background: dc.dot, boxShadow: `0 0 0 2px ${dc.dot}33` }} />
                    <Typography sx={{
                      fontSize: '0.78rem', fontWeight: 600, color: dc.color,
                      background: dc.bg, px: 1.2, py: 0.3, borderRadius: '6px',
                    }}>
                      {journey.difficulty}
                    </Typography>
                  </Box>
                  {/* Learners — MUI icon replacing 👥 */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                    <LearnersIcon sx={{ fontSize: '0.95rem', color: theme.palette.text.secondary }} />
                    <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary, fontWeight: 500 }}>
                      {journey.learners} learners
                    </Typography>
                  </Box>
                </Box>

                {/* Prerequisites — MUI icon replacing ✅ / 📌 */}
                <Box sx={{
                  display: 'flex', alignItems: 'center', gap: 0.8, mb: 2.5,
                  px: 1.2, py: 0.8, borderRadius: '8px',
                  background: noPrereq ? '#f0fdf4' : '#fffbeb',
                  border: `1px solid ${noPrereq ? '#bbf7d0' : '#fde68a'}`,
                }}>
                  {noPrereq
                    ? <NoPrereqIcon sx={{ fontSize: '0.95rem', color: '#15803d' }} />
                    : <PrereqIcon sx={{ fontSize: '0.95rem', color: '#92400e' }} />
                  }
                  <Typography sx={{
                    fontSize: '0.73rem', fontWeight: 600,
                    color: noPrereq ? '#15803d' : '#92400e',
                  }}>
                    {journey.prerequisites}
                  </Typography>
                </Box>

                {/* CTA Button */}
                <Button
                  fullWidth
                  onClick={() => navigate(`/roadmap/${journey.courseId}`, { state: { course: journey } })}
                  endIcon={<ArrowIcon sx={{ transition: 'transform 0.2s ease', ...(isHovered && { transform: 'translateX(4px)' }) }} />}
                  sx={{
                    py: 1.3, borderRadius: '12px', fontWeight: 700,
                    fontSize: '0.88rem', letterSpacing: '0.2px', textTransform: 'none',
                    background: isHovered ? journey.accent : 'linear-gradient(135deg, #0c5acf, #0c5acf)',
                    color: '#fff',
                    boxShadow: isHovered ? `0 8px 24px ${journey.accentColor}55` : '0 4px 14px rgba(233,69,96,0.3)',
                    transition: 'all 0.3s ease',
                    '&:hover': { background: journey.accent, boxShadow: `0 8px 24px ${journey.accentColor}55` },
                  }}
                >
                  View Roadmap
                </Button>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};

export default StartJourney;