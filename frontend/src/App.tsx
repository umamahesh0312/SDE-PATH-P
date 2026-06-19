import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import StartJourney from './pages/StartJourney/StartJourney';
import Journeys from './pages/Journeys/Journeys';
import Assessments from './pages/Assessments/Assessments';
import AiTutor from './pages/AiTutor/AiTutor';
import CodePractice from './pages/CodePractice/CodePractice';
import Resources from './pages/Resources/Resources';
import Settings from './pages/Settings/Settings';
// ADD this with your other page imports at the top of App.tsx
import RoadmapPage from './pages/RoadmapPage/RoadmapPage';
// 1.  this imports the  couse details page   
import CourseDetails from './pages/CourseDetails/CourseDetails';
// ADD with other imports
import TopicLearning from './pages/TopicLearning/TopicLearning.tsx';
const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976D2',
    },
    secondary: {
      main: '#42A5F5',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
  },
});

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#42A5F5',
    },
    secondary: {
      main: '#64B5F6',
    },
    background: {
      default: '#0D1B2A',
      paper: '#162A3A',
    },
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Oxygen", "Ubuntu", "Cantarell", sans-serif',
  },
});

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = React.useState<boolean>(false);
  const theme = isDarkMode ? darkTheme : lightTheme;

  const handleThemeToggle = (isDark: boolean) => {
    setIsDarkMode(isDark);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <Layout isDarkMode={isDarkMode}>
                <Dashboard />
              </Layout>
            }
          />
          <Route
            path="/start-journey"
            element={
              <Layout isDarkMode={isDarkMode}>
                <StartJourney />
              </Layout>
            }
          />
          <Route
            path="/journeys"
            element={
              <Layout isDarkMode={isDarkMode}>
                <Journeys />
              </Layout>
            }
          />
          <Route
            path="/assessments"
            element={
              <Layout isDarkMode={isDarkMode}>
                <Assessments />
              </Layout>
            }
          />
          <Route
            path="/ai-tutor"
            element={
              <Layout isDarkMode={isDarkMode}>
                <AiTutor />
              </Layout>
            }
          />
          <Route
            path="/code-practice"
            element={
              <Layout isDarkMode={isDarkMode}>
                <CodePractice />
              </Layout>
            }
          />
          <Route
            path="/resources"
            element={
              <Layout isDarkMode={isDarkMode}>
                <Resources />
              </Layout>
            }
          />
          <Route
            path="/settings"
            element={
              <Layout isDarkMode={isDarkMode}>
                <Settings isDarkMode={isDarkMode} onThemeToggle={handleThemeToggle} />
              </Layout>
            }
          />

          {/* ── ADD THIS NEW ROUTE below Settings ── */}
          {/* Wrapping in Layout keeps the same sidebar/navbar as all other pages */}
          <Route
            path="/course-details"
            element={
              <Layout isDarkMode={isDarkMode}>
                <CourseDetails />
              </Layout>
            }
          />
          {/* ADD this route — :courseId reads dynamic value from URL */}
          {/* Example: /roadmap/dsa or /roadmap/fullstack */}
          <Route
            path="/roadmap/:courseId"
            element={
              <Layout isDarkMode={isDarkMode}>
                <RoadmapPage />
              </Layout>
            }
          />
                    // :topicId reads the topic from URL e.g. /learn/html or /learn/nodejs
          <Route
            path="/learn/:topicId"
            element={
              <Layout isDarkMode={isDarkMode}>
                <TopicLearning />
              </Layout>
            }
          /> 
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
