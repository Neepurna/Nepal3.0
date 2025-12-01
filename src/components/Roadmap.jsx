import React from 'react';
import { Box, Container, Typography, Paper } from '@mui/material';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const RoadmapStep = ({ phase, title, time, items, isLast }) => (
  <Box
    sx={{
      position: 'relative',
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 3fr' },
      gap: { xs: 2, md: 4 },
      mb: isLast ? 0 : 6,
      pl: { xs: 4, md: 0 },
    }}
  >
    {/* Timeline Line for Mobile */}
    <Box
      sx={{
        display: { xs: 'block', md: 'none' },
        position: 'absolute',
        left: 5,
        top: 0,
        bottom: isLast ? '50%' : 0,
        width: 2,
        backgroundColor: '#e2e8f0',
      }}
    />

    {/* Phase Info */}
    <Box sx={{ textAlign: { xs: 'left', md: 'right' }, pt: 1 }}>
      <Typography
        variant="overline"
        sx={{
          color: 'primary.main',
          fontWeight: 700,
          letterSpacing: 2,
          display: 'block',
          mb: 1,
        }}
      >
        {phase}
      </Typography>
      <Box
        component="span"
        sx={{
          display: 'inline-block',
          backgroundColor: '#f1f5f9',
          color: '#64748b',
          fontSize: '0.75rem',
          px: 1.5,
          py: 0.5,
          borderRadius: 1,
        }}
      >
        {time}
      </Box>
    </Box>

    {/* Timeline Marker */}
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        justifyContent: 'center',
        alignItems: 'flex-start',
        pt: 1,
      }}
    >
      <Box
        sx={{
          width: 12,
          height: 12,
          borderRadius: '50%',
          backgroundColor: 'primary.main',
          position: 'relative',
          '&::after': isLast ? {} : {
            content: '""',
            position: 'absolute',
            top: 12,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 2,
            height: 100,
            backgroundColor: '#e2e8f0',
          },
        }}
      />
    </Box>

    {/* Content */}
    <Box sx={{ pt: 1 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {title}
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
        {items.map((item, idx) => (
          <Box
            component="li"
            key={idx}
            sx={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 1.5,
              mb: 1.5,
            }}
          >
            <FiberManualRecordIcon sx={{ fontSize: 8, color: 'primary.main', mt: 1 }} />
            <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
              {item}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  </Box>
);

const Roadmap = () => {
  const phases = [
    {
      phase: 'Phase 1',
      time: '0 - 12 Months',
      title: 'Foundations & Identity',
      items: [
        'Establish National Digital Transformation Commission.',
        'Aggressive rollout of Mobile Biometric Enrollment units for rural areas.',
        'Build the \'X-Road\' Data Exchange prototype.',
        'Pass Data Protection & Privacy Legislation.',
      ],
    },
    {
      phase: 'Phase 2',
      time: '1 - 3 Years',
      title: 'Corruption Reduction',
      items: [
        'Launch Blockchain-based Public Procurement (Smart Contracts).',
        'Digitize Land Registry with tokenized titles.',
        'Integrate Digital Payments for social security to prevent leakage.',
        'Education credential verification on blockchain.',
      ],
    },
    {
      phase: 'Phase 3',
      time: '3 - 7 Years',
      title: 'Advanced Digital Democracy',
      items: [
        '100% of government services accessible online.',
        'Blockchain-secured e-Voting pilots.',
        'Automated Tax Administration.',
        'Export technical expertise to regional neighbors.',
      ],
    },
  ];

  return (
    <Box id="roadmap" sx={{ py: 12 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Implementation Roadmap
          </Typography>
          <Typography variant="body1" color="text.secondary">
            A phased approach to transformation.
          </Typography>
        </Box>

        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          {phases.map((phase, idx) => (
            <RoadmapStep key={idx} {...phase} isLast={idx === phases.length - 1} />
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Roadmap;
