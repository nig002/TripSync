import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent, CardMedia, useMediaQuery } from '@mui/material';
import { Link } from 'react-router-dom';
import './LandingPage.css';


import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#00458b',
      // light: will be calculated from palette.primary.main,
      // dark: will be calculated from palette.primary.main,
      // contrastText: will be calculated to contrast with palette.primary.main
    },
    secondary: {
      main: '#deae68',
    },
  },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 20,
          },
        },
      },
    },
});

const LandingPage: React.FC = () => {
  const isSmallScreen = useMediaQuery('(max-width:600px)');

  // Hardcoded data
  const backgroundImage = "https://source.unsplash.com/random/1920x1080?travel";
  const headline = "Your Journey Starts Here";
  const subtitle = "Plan, Pack, and Track - Your Ultimate Travel Companion!";
  const ctaText = "Get Started";
  const ctaLink = "/signup";
  
  const features = [
    {
      title: 'Group Trips',
      description: 'Create Group Trips and Plan Your Itinerary Together.',
      image: 'https://source.unsplash.com/random/300x200?feature1',
    },
    {
      title: 'Packing List',
      description: 'Create a Packing List for Your Trip and Share it with Your Group.',
      image: 'https://source.unsplash.com/random/300x200?feature2',
    },
    {
      title: 'Budget Tracker',
      description: 'Track Your Expenses and Split Costs with Your Group Members.',
      image: 'https://source.unsplash.com/random/300x200?feature3',
    },
  ];

  const about = {
    title: 'About Our Company',
    description: 'We are a company that does things. We have a passion for doing things well.',
    image: 'https://lps-images.moneysmart.co/content/14743/content_image/7ff9325bcb75d0f104d3f2982410d2eb.png',
  };

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'center',
          color: '#deae68',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(5px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
          }}
        />
        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1 }}>
          <ThemeProvider theme={theme}>
          <Typography variant={isSmallScreen ? 'h4' : 'h2'} color="secondary.main" gutterBottom>
            {headline}
          </Typography>
          <Typography variant={isSmallScreen ? 'h6' : 'h5'} gutterBottom>
            {subtitle}
          </Typography>
          </ThemeProvider>
          <Button
            variant="contained"
            color="primary"
            component={Link}
            to={ctaLink}
            sx={{ mt: 3, transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.1)' } }}
          >
            {ctaText}
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        <ThemeProvider theme={theme}>
        <Typography variant="h4" color="secondary.main" align="center" gutterBottom>
          Features
        </Typography>
        </ThemeProvider>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card>
                <CardMedia
                  component="img"
                  height="140"
                  image={feature.image}
                  alt={feature.title}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* About Section */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        <ThemeProvider theme={theme}>
          <Typography variant="h4" color="secondary.main" align="center" gutterBottom>
            About Us
          </Typography>
        </ThemeProvider>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Card sx={{ boxShadow: 0, border: 'none' }}>
              <CardMedia
                component="img"
                height="300"
                image={about.image}
                alt={about.title}
              />
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
        <ThemeProvider theme={theme}>
            <Typography variant="h6" color="primary.main" gutterBottom>
              {about.title}
            </Typography>
            <Typography variant="body1" color="primary.main">
              {about.description}
            </Typography>
        </ThemeProvider>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default LandingPage;
