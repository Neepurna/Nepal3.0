import React from 'react';
import { Box, Container, Typography, Grid, Chip, Paper } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const FeatureRow = ({ title, oldWay, newWay }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
      gap: 3,
      py: 4,
      borderBottom: '1px solid rgba(100, 116, 139, 0.2)',
      '&:last-child': { borderBottom: 0 },
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <CheckCircleIcon sx={{ color: '#34d399', fontSize: 20 }} />
      <Typography variant="subtitle1" fontWeight="600" color="white">
        {title}
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <Typography variant="caption" sx={{ color: '#ef4444', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
        Before
      </Typography>
      <Typography variant="body2" sx={{ color: '#94a3b8' }}>
        {oldWay}
      </Typography>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <Typography variant="caption" sx={{ color: '#34d399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>
        After
      </Typography>
      <Typography variant="body2" sx={{ color: '#86efac' }}>
        {newWay}
      </Typography>
    </Box>
  </Box>
);

const WhyBlockchain = () => {
  return (
    <Box sx={{ backgroundColor: '#0f172a', color: '#cbd5e1', py: 12 }}>
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          <Grid item xs={12} lg={6}>
            <Chip
              label="TECHNOLOGY LAYER"
              sx={{
                mb: 3,
                backgroundColor: 'rgba(168, 85, 247, 0.2)',
                color: '#c084fc',
                fontWeight: 600,
              }}
            />
            <Typography variant="h3" fontWeight="bold" color="white" gutterBottom>
              Why Blockchain?
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.8, color: '#94a3b8' }}>
              It's not just about cryptocurrency. In governance, blockchain acts as an{' '}
              <Box component="span" sx={{ color: 'white', fontWeight: 600 }}>
                immutable digital notary
              </Box>
              . It ensures that once a record (like a land title or a budget allocation) is written, it cannot be secretly altered by corrupt officials.
            </Typography>
            <Paper
              sx={{
                backgroundColor: 'rgba(30, 41, 59, 0.5)',
                border: '1px solid #334155',
                p: 3,
                borderRadius: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <SecurityIcon sx={{ color: '#60a5fa', fontSize: 20 }} />
                <Typography variant="subtitle1" fontWeight="bold" color="white">
                  The "Trust Machine"
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ color: '#94a3b8' }}>
                Inspired by Estonia's KSI Blockchain, we propose hashing critical public data. The actual data stays private in government databases, but the "fingerprint" (hash) is on the public blockchain, making tampering impossible to hide.
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} lg={6}>
            <Paper
              sx={{
                backgroundColor: '#1e293b',
                border: '1px solid #334155',
                p: 4,
                borderRadius: 3,
              }}
            >
              <FeatureRow
                title="Land Registry"
                oldWay="Paper deeds are lost, forged, or altered by officials."
                newWay="Tokenized titles. Ownership history is unchangeable."
              />
              <FeatureRow
                title="Public Procurement"
                oldWay="Contracts modified in secret; kickbacks hidden."
                newWay="Smart contracts release funds only when milestones are verified."
              />
              <FeatureRow
                title="Citizen Data"
                oldWay="Agencies snoop on data without citizen knowledge."
                newWay="Every data access is logged. Citizens can see who viewed their file."
              />
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default WhyBlockchain;
