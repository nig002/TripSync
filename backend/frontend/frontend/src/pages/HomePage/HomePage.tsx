import React from "react";
import TripList from "../../components/TripList/TripList";
import { Box, Fab, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { useNavigate } from 'react-router-dom';


const HomePage: React.FC = () => {

const navigate = useNavigate();

  return (
    <Box sx={{ margin: "auto", width: "80%", paddingBottom: "4rem"}}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingBottom: "2rem",
          paddingTop: "1rem"
        }}
      >
        <Typography
          variant="h4"
          component="h1"
          align="left"
          style={{ marginTop: "1rem", marginLeft: "3rem", marginBottom:"1rem"}}
        >
          <strong>Your Upcoming Trips</strong>
        </Typography>
        <Fab
          variant="extended"
          color="primary"
          aria-label="add"
          onClick={() => navigate('/create/plan')}
          sx={{ alignSelf: "right", zIndex: 999, backgroundColor: '#00458b' }}
        >
          <AddIcon sx={{ mr: 1 }} />
          Plan new trip
        </Fab>
      </Box>
      <TripList />
    </Box>
  );
};

export default HomePage;
