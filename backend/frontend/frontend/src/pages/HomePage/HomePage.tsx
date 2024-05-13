import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import JoinTrip from "../../components/JoinTrip/JoinTrip";
import TripList from "../../components/TripList/TripList";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AddIcon from "@mui/icons-material/Add";
import { ThemeProvider } from "@mui/material/styles";
import { typographyTheme, buttonTheme } from "../../themes/customTheme";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [isJoinTripOpen, setJoinTripOpen] = useState(false);
  const [reloadTiles, setReloadTiles] = useState(false);

  const reload_tiles_true = () => {
    setReloadTiles(true);
  };

  const reload_tiles_false = () => {
    setReloadTiles(false);
  };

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
        <ThemeProvider theme={typographyTheme}>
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
        <Box>
          <ThemeProvider theme={buttonTheme}>
            <Button
              variant="outlined"
              color="primary"
              aria-label="add"
              onClick={() => setJoinTripOpen(true)}
              sx={{
                zIndex: 1,
                mr: 2,
              }}
            >
              <ArrowForwardIcon sx={{ mr: 1 }} />
              Join Trip
            </Button>
            <Button
              variant="contained"
              color="primary"
              aria-label="add"
              onClick={() => navigate("/create/plan")}
              sx={{
                zIndex: 1,
              }}
            >
              <AddIcon sx={{ mr: 1 }} />
              Plan new trip
            </Button>
          </ThemeProvider>
        </Box>
      </Box>
      <TripList refreshedTiles={reload_tiles_false} reloadTiles={reloadTiles} />

      {/* Modal for joining trips */}
      <JoinTrip
        open={isJoinTripOpen}
        setOpen={setJoinTripOpen}
        refreshTiles={reload_tiles_true}
      />
    </Box>
  );
};

export default HomePage;
