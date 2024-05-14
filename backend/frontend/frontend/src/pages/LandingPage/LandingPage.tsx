import React from "react";
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faSuitcase,
  faDollarSign,
} from "@fortawesome/free-solid-svg-icons";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00458b",
    },
    secondary: {
      main: "#deae68",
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
  const isSmallScreen = useMediaQuery("(max-width:600px)");

  // Hardcoded data
  const backgroundImage = "https://source.unsplash.com/random/1920x1080?travel";
  const headline = "Your Journey Starts Here";
  const subtitle = "Plan, Pack, and Track - Your Ultimate Travel Companion!";

  const features = [
    {
      title: "Group Trips",
      description: "Create Group Trips and Plan Your Itinerary Together.",
      image: "/static/groupTrip.png",
      icon: faUsers,
    },
    {
      title: "Packing List",
      description:
        "Create a Packing List for Your Trip and Share it with Your Group.",
      image: "/static/packingList.jpg",
      icon: faSuitcase,
    },
    {
      title: "Budget Tracker",
      description:
        "Track Your Expenses and Split Costs with Your Group Members.",
      image: "/static/budgetTracker.jpg",
      icon: faDollarSign,
    },
  ];

  const about = {
    description:
      "We are a travel companion app that helps you plan, pack, and track your journeys. Our goal is to make your travel experience smoother and more enjoyable.",
    image:
      "https://lps-images.moneysmart.co/content/14743/content_image/7ff9325bcb75d0f104d3f2982410d2eb.png",
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          position: "relative",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          overflow: "hidden",
          background: `linear-gradient(to bottom, rgba(0, 72, 91, 0.7), rgba(222, 174, 104, 0.7)), url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
          <Typography
            variant={isSmallScreen ? "h3" : "h1"}
            color="secondary.main"
            gutterBottom
            sx={{
              fontWeight: "bold",
              animation: "fadeIn 1s ease-in-out",
            }}
          >
            {headline}
          </Typography>
          <Typography
            variant={isSmallScreen ? "h5" : "h5"}
            color="white"
            gutterBottom
            sx={{
              fontWeight: "bold",
              animation: "fadeIn 2s ease-in-out",
            }}
          >
            {subtitle}
          </Typography>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        <Typography
          variant="h4"
          color="secondary.main"
          align="center"
          gutterBottom
        >
          Core Features
        </Typography>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  boxShadow: 3,
                  border: "none",
                  transition: "transform 0.2s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              >
                <CardMedia
                  component="img"
                  height="240"
                  image={feature.image}
                  alt={feature.title}
                />
                <CardContent>
                  <Typography variant="h6" gutterBottom color="primary.main">
                    <FontAwesomeIcon icon={feature.icon} /> {feature.title}
                  </Typography>
                  <Typography variant="body2" color="primary.main">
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
        <Typography
          variant="h4"
          color="secondary.main"
          align="center"
          gutterBottom
        >
          About Us
        </Typography>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Card sx={{ boxShadow: 0, border: "none" }}>
              <CardMedia component="img" height="300" image={about.image} />
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h6" color="primary.main" gutterBottom>
              {/* About Us */}
            </Typography>
            <Typography variant="body1" color="primary.main">
              {about.description}
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* CSS Animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </ThemeProvider>
  );
};

export default LandingPage;
