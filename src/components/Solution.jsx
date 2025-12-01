import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent, Chip } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import StorageIcon from '@mui/icons-material/Storage';
import PaymentIcon from '@mui/icons-material/Payment';

const Pillar = ({ icon: Icon, title, desc, color }) => (
  <Box sx={{ position: 'relative', height: '100%' }}>
    <Box
      sx={{
        position: 'absolute',
        inset: 0,
        backgroundColor: `${color}.50`,
        borderRadius: 4,
        transform: 'rotate(3deg)',
        opacity: 0.5,
        transition: 'transform 0.3s',
        '&:hover': {
          transform: 'rotate(6deg)',
        },
      }}
    />
    <Card
      sx={{
        position: 'relative',
        height: '100%',
        p: 2,
      }}
    >
      <CardContent sx={{ textAlign: 'center' }}>
        <Box
          sx={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            backgroundColor: `${color}.50`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 3,
          }}
        >
          <Icon sx={{ fontSize: 32, color: `${color}.main` }} />
        </Box>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
          {desc}
        </Typography>
      </CardContent>
    </Card>
  </Box>
);

const Solution = () => {
  return (
    <Box id="solution" sx={{ py: 12 }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Chip
            label="THE SOLUTION"
            sx={{
              mb: 2,
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#10b981',
              fontWeight: 600,
            }}
          />
          <Typography variant="h3" fontWeight="bold" gutterBottom>
            Digital Public Infrastructure (DPI)
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700, mx: 'auto' }}>
            A unified framework modeled after successful implementations in Estonia and Singapore, built on three foundational pillars.
          </Typography>
        </Box>

        <Box sx={{ position: 'relative' }}>
          {/* Connector Line */}
          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              position: 'absolute',
              top: '50%',
              left: 0,
              right: 0,
              height: 4,
              background: 'linear-gradient(to right, rgba(59, 130, 246, 0.2), rgba(168, 85, 247, 0.2), rgba(16, 185, 129, 0.2))',
              transform: 'translateY(-50%)',
              zIndex: 0,
            }}
          />

          <Grid container spacing={6} sx={{ position: 'relative', zIndex: 1, flexWrap: { xs: 'wrap', md: 'nowrap' } }}>
            <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
              <Pillar
                icon={PeopleIcon}
                title="Digital Identity"
                color="primary"
                desc="Biometric-secured 'Nagarik Card' serving as the single source of truth for all services. Linked to blockchain for immutable access logs."
              />
            </Grid>
            <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
              <Pillar
                icon={StorageIcon}
                title="Data Exchange"
                color="secondary"
                desc="An 'X-Road' style middleware allowing government agencies to share data securely. Citizens provide info once; agencies share it instantly."
              />
            </Grid>
            <Grid item xs={12} md={4} sx={{ minWidth: { md: '300px' } }}>
              <Pillar
                icon={PaymentIcon}
                title="Digital Payments"
                color="success"
                desc="Transparent, programmable money for government spending (procurement, welfare). Reduces leakage and ensures funds reach beneficiaries."
              />
            </Grid>
          </Grid>
        </Box>
      </Container>
    </Box>
  );
};

export default Solution;
