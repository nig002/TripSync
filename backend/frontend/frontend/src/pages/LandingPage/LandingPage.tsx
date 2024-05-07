import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent, CardMedia, useMediaQuery } from '@mui/material';
import { Link } from 'react-router-dom';
import './LandingPage.css';

interface LandingPageProps {
  backgroundImage: string;
  headline: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  features: Array<{ title: string; description: string; image: string }>;
  about: { title: string; description: string; image: string };
}

const LandingPage: React.FC<LandingPageProps> = ({
  backgroundImage,
  headline,
  subtitle,
  ctaText,
  ctaLink,
  features,
  about,
}) => {
  const isSmallScreen = useMediaQuery('(max-width:600px)');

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
          <Typography variant={isSmallScreen ? 'h4' : 'h2'} gutterBottom>
            {headline}
          </Typography>
          <Typography variant={isSmallScreen ? 'h6' : 'h5'} gutterBottom>
            {subtitle}
          </Typography>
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
        <Typography variant="h4" align="center" gutterBottom>
          Features
        </Typography>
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
        <Typography variant="h4" align="center" gutterBottom>
          About Us
        </Typography>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Card>
              <CardMedia
                component="img"
                height="300"
                image={about.image}
                alt={about.title}
              />
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom>
              {about.title}
            </Typography>
            <Typography variant="body1">
              {about.description}
            </Typography>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default LandingPage;
