import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Chip } from '@mui/material';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import LayersIcon from '@mui/icons-material/Layers';

const ProblemCard = ({ icon: Icon, title, stat, desc }) => (
  <Card
    sx={{
      height: '100%',
      transition: 'all 0.3s',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: 6,
      },
    }}
  >
    <CardContent sx={{ p: 4 }}>
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: 2,
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        <Icon sx={{ fontSize: 28, color: '#ef4444' }} />
      </Box>
      <Typography variant="h6" fontWeight="bold" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h3" fontWeight="900" sx={{ mb: 2, color: '#1e293b' }}>
        {stat}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
        {desc}
      </Typography>
    </CardContent>
  </Card>
);

const Challenges = () => {
  return (
    <Box id="challenge" sx={{ py: 12, backgroundColor: '#f8fafc' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8, maxWidth: 700, mx: 'auto' }}>
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            The Context: A System in Crisis
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Following the 2025 protests, critical failures in the current governance structure were exposed.
          </Typography>
        </Box>

        <Grid container spacing={4} sx={{ flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
          <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
            <ProblemCard
              icon={WarningAmberIcon}
              title="Identity Crisis"
              stat="66%"
              desc="Of citizens haven't collected National ID cards due to distribution failures, creating a massive service gap."
            />
          </Grid>
          <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
            <ProblemCard
              icon={TrendingDownIcon}
              title="Economic Distress"
              stat="22.7%"
              desc="Youth unemployment rate, fueling mass migration and the 'Gen Z' protests that destabilized the government."
            />
          </Grid>
          <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
            <ProblemCard
              icon={LayersIcon}
              title="Fragmented Data"
              stat="Siloed"
              desc="Ministries operate in isolation. Citizens must submit the same documents repeatedly to different agencies."
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Challenges;
