import { useEffect, useState } from "react";
import AspectRatio from "@mui/joy/AspectRatio";
import Typography from "@mui/material/Typography";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import Stack from "@mui/joy/Stack";
// import Card from "@mui/joy/Card";
import Card from "@mui/material/Card";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Plan } from "../../utils/constants";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import ButtonBase from "@mui/material/ButtonBase";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: "relative",
  height: 226.1,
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

export default function TripList() {
  const { isAuthenticated } = useAuthFunctions();
  const [plans, setPlans] = useState<Plan[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      fetchPlans();
    }
  }, [isAuthenticated]);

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
    navigate(`/calendar`);
  };

  return (
    <>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="center"
        sx={{ flexWrap: "wrap" }}
      >
        {/* Create Plan Button */}
        {/* <Button
          onClick={() => navigate("/create")}
          variant="outlined"
          sx={{
            width: 300,
            height: "226.1px",
            cursor: "pointer",
            margin: "1rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: "1rem",
            color: "blue", // Changes the text and border color
            borderColor: "blue", // Explicitly setting border color
            "&:hover": {
              backgroundColor: "rgba(0, 0, 255, 0.1)", // Custom hover background color (light blue)
              borderColor: "rgba(0,0, 255, 0.1)", // Darker blue on hover for the border
            },
          }}
        >
          <AddRoundedIcon sx={{ fontSize: 70, color: "blue" }} />
          <Typography
            variant="h6"
            sx={{
              position: "absolute",
              bottom: "17px",
              width: "100%",
              textAlign: "center",
              color: "inherit", // Inherits color from parent which is set to blue
            }}
          >
            Create Trip
          </Typography>
        </Button> */}

        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            minWidth: 300,
            width: 332,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <ImageButton
            focusRipple
            key="create-trip"
            style={{
              width: 300,
              borderRadius: "4px", // Rounded corners for the image button
              overflow: "hidden", // Ensures the background image respects the border radius
            }}
            onClick={() => navigate("/create")}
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
                variant="h6"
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

        {plans.length === 0 ? (
          <Typography variant="body1" sx={{ marginTop: "0.5em" }}>
            You have no plans yet.
          </Typography>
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
                sx={{ width: 300, cursor: "pointer", margin: "1rem" }}
              >
                <AspectRatio>
                  <img
                    srcSet="https://images.unsplash.com/photo-1502657877623-f66bf489d236?auto=format&fit=crop&w=800&dpr=2 2x"
                    alt={trip.name}
                  />
                </AspectRatio>
                <div>
                  <Typography variant="h6">{trip.name}</Typography>
                  <Typography variant="caption">
                    {trip.date_from} ‒ {trip.date_to}
                  </Typography>
                </div>
              </Card>
            ))
        )}
      </Stack>
    </>
  );
}
