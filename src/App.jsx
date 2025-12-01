import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Hero from './components/Hero';
import Challenges from './components/Challenges';
import Solution from './components/Solution';
import WhyBlockchain from './components/WhyBlockchain';
import Roadmap from './components/Roadmap';
import Footer from './components/Footer';
import Navigation from './components/Navigation';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#3b82f6',
    },
    secondary: {
      main: '#10b981',
    },
    background: {
      default: '#ffffff',
      paper: '#f8fafc',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navigation />
      <Hero />
      <Challenges />
      <Solution />
      <WhyBlockchain />
      <Roadmap />
      <Footer />
    </ThemeProvider>
  );
}

export default App;
