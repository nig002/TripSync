import React from "react";
import TripList from "../../components/TripList/TripList";
import { Box, Button, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { typographyTheme, buttonTheme } from "../../themes/customTheme";

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
      <Box sx={{ margin: "auto", width: "80%", paddingBottom: "4rem" }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: "2rem",
            paddingTop: "1rem",
          }}
        >
        <ThemeProvider theme={ typographyTheme }>
          <Typography
            variant="h4"
            component="h1"
            align="left"
            color="primary"
            style={{
              marginTop: "1rem",
              marginLeft: "3rem",
              marginBottom: "1rem",
            }}
          >
            Upcoming Trips
          </Typography>
          </ThemeProvider>
          <ThemeProvider theme={ buttonTheme }>
            <Button
              variant="contained"
              color="primary"
              aria-label="add"
              onClick={() => navigate("/create/plan")}
              sx={{ alignSelf: "right", backgroundColor: "#00458b", zIndex: 1 }}
            >
              <AddIcon sx={{ mr: 1 }} />
              Plan new trip
            </Button>
          </ThemeProvider>
        </Box>
        <TripList />
      </Box>
  );
};

export default HomePage;
