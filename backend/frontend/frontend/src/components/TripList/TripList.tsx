import { useEffect, useState } from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/material/Typography";
// import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Stack from "@mui/joy/Stack";
import Card from "@mui/material/Card";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Plan } from "../../utils/constants";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

interface TripListProps {
  refreshedTiles: () => void;
  reloadTiles: boolean;
}

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: "relative",
  height: 226.1,
  width: '100%', // Responsive width
  maxWidth: 300, 
  width: 300,
  margin: "1rem",
  [theme.breakpoints.down("sm")]: {
    width: "100% !important", // Overrides inline-style
    height: 100,
  },
  "&:hover, &.Mui-focusVisible": {
    zIndex: 1,
    "& .MuiImageBackdrop-root": {
      opacity: 0.15,
    },
    "& .MuiImageMarked-root": {
      opacity: 0,
    },
    "& .MuiTypography-root": {
      border: "4px solid currentColor",
    },
  },
}));

const ImageSrc = styled("span")({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: "cover",
  backgroundPosition: "center 40%",
});

const Image = styled("span")(({ theme }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled("span")(({ theme }) => ({
  position: "absolute",
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create("opacity"),
}));

const ImageMarked = styled("span")(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: "absolute",
  bottom: -2,
  left: "calc(50% - 9px)",
  transition: theme.transitions.create("opacity"),
}));

const TripList: React.FC<TripListProps> = ({ refreshedTiles, reloadTiles }) => {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([])

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchPlans();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (reloadTiles) {
      fetchPlans();
      refreshedTiles();
    }
  }, [reloadTiles]);

  const fetchPlans = async () => {
    try {
      const response = await axios.get("/plans/");
      setPlans(response.data);
    } catch (error) {
      console.error("Error fetching plans:", error);
    }
  };

  const handleCardClick = (trip: Plan) => {
    // Handle card click event here
    // trip.name; //navigate the user to /trip/<tripId>
    // navigate(`/trip/${trip.id}`);
    localStorage.setItem("plan_id", trip.id.toString()); // Set plan_id in localStorage
    navigate("/trip");
  };

  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{ flexWrap: "wrap" }}
      >
        {plans.length === 0 ? (
          <>
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                width: 384,
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <ImageButton
                focusRipple
                key="create-trip"
                style={{
                  width: 500,
                  height: 270.767,
                  borderRadius: "4px", // Rounded corners for the image button
                  overflow: "hidden", // Ensures the background image respects the border radius
                }}
                onClick={() => navigate("/create/trip")}
              >
                <ImageSrc
                  style={{
                    backgroundImage: `url('https://cdn1.vectorstock.com/i/1000x1000/22/60/travel-and-tour-seamless-pattern-background-vector-31882260.jpg')`,
                  }}
                />
                <ImageBackdrop className="MuiImageBackdrop-root" />
                <Image>
                  <Typography
                    component="span"
                    variant="h5"
                    color="inherit"
                    sx={{
                      position: "relative",
                      p: 2,
                      pt: 2,
                      pb: (theme) => `calc(${theme.spacing(1)} + 6px)`,
                    }}
                  >
                    Create Trip
                    {/* <AddRoundedIcon sx={{ fontSize: 30, color: "inherit", mr: 1 }} />  */}
                    <ImageMarked className="MuiImageMarked-root" />
                  </Typography>
                </Image>
              </ImageButton>
            </Box>
          </>
        ) : (
          plans
            .sort(
              (a, b) =>
                new Date(a.date_from).getTime() -
                new Date(b.date_from).getTime()
            )
            .map((trip, index) => (
              <Card
                key={index}
                onClick={() => handleCardClick(trip)}
                variant="outlined"
                sx={{
                  width: 350,
                  cursor: "pointer",
                  margin: "1rem",
                  paddingBottom: "14px",
                  transition: "transform 0.3s ease-in-out", // Add this line to animate the transform property
                  "&:hover": {
                    boxShadow: "0 0 11px rgba(33,33,33,.2)", // This will add a shadow to the card on hover
                    transform: "scale(1.02)", // Add this line to scale the card on hover
                    "& img": {
                      // Add this line to select the image
                      // transform: 'scale(1.01)', // Add this line to scale the image on hover
                      // transition: "transform 0.3s ease-in-out", // Add this line to animate the transform property of the image
                    },
                    "& .arrow-icon": {
                      // Add this line to select the arrow icon
                      opacity: 1, // Add this line to make the arrow icon visible on hover
                      transform: "translateX(0)", // Add this line to animate the arrow icon on hover
                    },
                  },
                }}
              >
                <AspectRatio sx={{ marginBottom: "7px" }}>
                  <img
                    srcSet={`https://source.unsplash.com/random/1920x1080?travel-${trip.id}`}
                    alt={trip.name}
                  />
                </AspectRatio>
                <div>
                  <Typography variant="h6">{trip.name}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {new Date(trip.date_from).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                    })}{" "}
                    &ndash;{" "}
                    {new Date(trip.date_to).toLocaleDateString(undefined, {
                      day: "numeric",
                      month: "short",
                    })}
                  </Typography>
                </div>
                <ArrowForwardIosIcon
                  className="arrow-icon" // Add this line to give the arrow icon a class name
                  sx={{
                    position: "absolute", // Add this line to position the arrow icon
                    bottom: 23, // Add this line to position the arrow icon
                    right: 14, // Add this line to position the arrow icon
                    opacity: 0, // Add this line to make the arrow icon invisible by default
                    transition:
                      "opacity 0.3s ease-in-out, transform 0.3s ease-in-out", // Add this line to animate the opacity and transform properties
                    transform: "translateX(20px)", // Add this line to move the arrow icon to the right by default
                  }}
                />
              </Card>
            ))
        )}
      </Stack>
    </>
  );
};
export default TripList;
