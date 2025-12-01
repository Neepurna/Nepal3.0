import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#f8fafc',
        borderTop: '1px solid #e2e8f0',
        py: 6,
        textAlign: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 1, mb: 2 }}>
          <PublicIcon sx={{ color: 'primary.main' }} />
          <Typography variant="h6" fontWeight="bold">
            Digital Nepal
          </Typography>
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}
        >
          Based on the research paper: "A Blockchain Framework for Digital Public Infrastructure (DPI): Transforming Identity and Data Exchange in Governance".
        </Typography>
        <Typography variant="caption" color="text.disabled">
          © 2025 Transformation Initiative. Designed for clarity.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
