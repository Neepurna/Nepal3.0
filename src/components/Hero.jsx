import React from 'react';
import { Box, Container, Typography, Button, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import DownloadIcon from '@mui/icons-material/Download';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0f172a',
        color: 'white',
        overflow: 'hidden',
        pt: 8,
      }}
    >
      {/* Animated Background Blobs */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          opacity: 0.2,
          pointerEvents: 'none',
          '& > div': {
            position: 'absolute',
            borderRadius: '50%',
            filter: 'blur(80px)',
            animation: 'blob 7s infinite',
          },
          '@keyframes blob': {
            '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
            '33%': { transform: 'translate(30px, -50px) scale(1.1)' },
            '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
          },
        }}
      >
        <Box sx={{ width: 400, height: 400, backgroundColor: '#3b82f6', top: -100, left: -100 }} />
        <Box sx={{ width: 400, height: 400, backgroundColor: '#a855f7', top: 0, right: -50, animationDelay: '2s' }} />
        <Box sx={{ width: 400, height: 400, backgroundColor: '#ec4899', bottom: -100, left: 100, animationDelay: '4s' }} />
      </Box>

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center', px: 3 }}>
        {/* Nepal 3.0 Neon Header */}
        <Box
          sx={{
            mb: 4,
            '@keyframes neonBlink': {
              '0%, 10%, 12%, 14%, 16%, 100%': {
                textShadow: `
                  0 0 5px #60a5fa,
                  0 0 10px #60a5fa,
                  0 0 15px #3b82f6
                `,
                color: '#fff',
              },
              '11%, 13%, 15%': {
                textShadow: 'none',
                color: '#cbd5e1',
              },
            },
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '3rem', md: '5rem' },
              fontWeight: 900,
              letterSpacing: '0.1em',
              color: '#fff',
              textTransform: 'uppercase',
              animation: 'neonBlink 2s ease-in-out 1',
              textShadow: `
                0 0 5px #60a5fa,
                0 0 10px #60a5fa,
                0 0 15px #3b82f6
              `,
              fontFamily: '"Courier New", monospace',
              position: 'relative',
              '&::before': {
                content: '"NEPAL 3.0"',
                position: 'absolute',
                left: 0,
                right: 0,
                top: 0,
                color: '#3b82f6',
                filter: 'blur(8px)',
                opacity: 0.4,
                zIndex: -1,
              },
            }}
          >
            NEPAL 3.0
          </Typography>
        </Box>

        <Typography 
          variant="h1" 
          sx={{ 
            fontSize: { xs: '2.5rem', md: '4rem' },
            fontWeight: 'bold',
            mb: 3,
            lineHeight: 1.2,
          }}
        >
          Rebuilding Trust Through{' '}
          <Box 
            component="span" 
            sx={{ 
              background: 'linear-gradient(to right, #60a5fa, #34d399)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Digital Governance
          </Box>
        </Typography>
        
        <Typography 
          variant="h5" 
          sx={{ 
            fontSize: { xs: '1.125rem', md: '1.5rem' },
            color: '#cbd5e1',
            mb: 5,
            fontWeight: 300,
          }}
        >
          Solving Nepal's governance crisis with a Blockchain-Based Digital Public Infrastructure.
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'center' }}>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => scrollToSection('challenge')}
            sx={{
              backgroundColor: 'white',
              color: '#0f172a',
              px: 4,
              py: 1.5,
              borderRadius: 50,
              fontWeight: 600,
              '&:hover': {
                backgroundColor: '#f1f5f9',
              },
            }}
          >
            Explore the Crisis
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => scrollToSection('solution')}
            sx={{
              borderColor: '#475569',
              color: 'white',
              px: 4,
              py: 1.5,
              borderRadius: 50,
              fontWeight: 600,
              '&:hover': {
                borderColor: '#64748b',
                backgroundColor: 'rgba(100, 116, 139, 0.1)',
              },
            }}
          >
            View the Solution
          </Button>
          <Button
            variant="outlined"
            size="large"
            startIcon={<DownloadIcon />}
            component="a"
            href="/ResearchPaper.pdf"
            download="Nepal_DPI_Research_Paper.pdf"
            sx={{
              borderColor: '#10b981',
              color: '#34d399',
              px: 4,
              py: 1.5,
              borderRadius: 50,
              fontWeight: 600,
              '&:hover': {
                borderColor: '#34d399',
                backgroundColor: 'rgba(52, 211, 153, 0.1)',
              },
            }}
          >
            Download Paper
          </Button>
        </Box>
      </Container>

      <Box
        sx={{
          position: 'absolute',
          bottom: 40,
          animation: 'bounce 2s infinite',
          '@keyframes bounce': {
            '0%, 100%': { transform: 'translateY(0)' },
            '50%': { transform: 'translateY(-10px)' },
          },
        }}
      >
        <KeyboardArrowDownIcon sx={{ fontSize: 40, color: '#64748b' }} />
      </Box>
    </Box>
  );
};

export default Hero;
