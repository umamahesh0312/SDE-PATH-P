import React from 'react';
import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import {
  VideoLibrary as VideoIcon,
  Article as ArticleIcon,
  Code as CodeIcon,
  School as CourseIcon,
} from '@mui/icons-material';

const Resources: React.FC = () => {
  const resources = [
    {
      section: 'Video Tutorials',
      icon: <VideoIcon sx={{ fontSize: '48px', color: '#e94560' }} />,
      items: [
        { title: 'DSA Crash Course', views: '125K', duration: '12 hours' },
        { title: 'System Design Interview', views: '89K', duration: '8 hours' },
        { title: 'Web Development Basics', views: '156K', duration: '15 hours' },
      ],
    },
    {
      section: 'Articles & Guides',
      icon: <ArticleIcon sx={{ fontSize: '48px', color: '#4facfe' }} />,
      items: [
        { title: 'Big O Notation Explained', views: '45K', author: 'Tech Team' },
        { title: 'REST API Best Practices', views: '78K', author: 'Tech Team' },
        { title: 'Database Optimization Guide', views: '52K', author: 'Tech Team' },
      ],
    },
    {
      section: 'Code Snippets',
      icon: <CodeIcon sx={{ fontSize: '48px', color: '#66bb6a' }} />,
      items: [
        { title: 'Tree Traversal Templates', stars: '234', language: 'Python' },
        { title: 'Common Algorithms', stars: '456', language: 'JavaScript' },
        { title: 'Design Pattern Examples', stars: '189', language: 'Java' },
      ],
    },
    {
      section: 'Courses',
      icon: <CourseIcon sx={{ fontSize: '48px', color: '#ffa726' }} />,
      items: [
        { title: 'Advanced JavaScript', enrolled: '5.2K', rating: '4.8' },
        { title: 'React Masterclass', enrolled: '8.1K', rating: '4.9' },
        { title: 'Node.js Backend', enrolled: '3.4K', rating: '4.7' },
      ],
    },
  ];

  return (
    <Box>
      {/* Header */}
      <Box sx={{ marginBottom: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', marginBottom: 1 }}>
          Resources Library
        </Typography>
        <Typography variant="body1" sx={{ color: '#666' }}>
          Access tutorials, articles, code snippets, and courses to supplement your learning.
        </Typography>
      </Box>

      {/* Resource Sections */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        {resources.map((section, sectionIdx) => (
          <Box key={sectionIdx}>
            {/* Section Header */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, marginBottom: 3 }}>
              {section.icon}
              <Typography variant="h5" sx={{ fontWeight: '600' }}>
                {section.section}
              </Typography>
            </Box>

            {/* Items Grid */}
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
              {section.items.map((item, itemIdx) => (
                <Card
                  key={itemIdx}
                  sx={{
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                      transform: 'translateY(-4px)',
                    },
                  }}
                >
                  <CardContent>
                    <Typography variant="h6" sx={{ fontWeight: '600', marginBottom: 2 }}>
                      {item.title}
                    </Typography>

                    {/* Dynamic metadata based on type */}
                    <Box sx={{ marginBottom: 2 }}>
                      {('views' in item) && (
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          👀 {(item as any).views} views
                          {(item as any).duration && ` • ⏱️ ${(item as any).duration}`}
                        </Typography>
                      )}
                      {('author' in item) && (
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          By {(item as any).author}
                        </Typography>
                      )}
                      {('stars' in item) && (
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          ⭐ {(item as any).stars} stars • {(item as any).language}
                        </Typography>
                      )}
                      {('enrolled' in item) && (
                        <Typography variant="body2" sx={{ color: '#666' }}>
                          👥 {(item as any).enrolled} enrolled • ⭐ {(item as any).rating}
                        </Typography>
                      )}
                    </Box>

                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        backgroundColor: '#e94560',
                        '&:hover': { backgroundColor: '#d63a50' },
                      }}
                    >
                      Access Now
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default Resources;
