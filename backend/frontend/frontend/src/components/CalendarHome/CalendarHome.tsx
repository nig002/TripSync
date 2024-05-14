import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CropOriginalIcon from "@mui/icons-material/CropOriginal";
import PhoneIcon from "@mui/icons-material/Phone";
import React, { useEffect, useState } from "react";
import { Container } from "@mui/material";
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Typography,
  List,
  ListItem,
  ListItemText,
  ThemeProvider,
  IconButton,
  CssBaseline,
} from "@mui/material";
import { buttonTheme, typographyTheme } from "../../themes/customTheme";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import AddTripMember from "../AddTripMember/AddTripMember";
import axios from "axios";

interface CalendarHomeProps {
  planId: number;
}

interface Plan {
  name: string;
  owner: number;
  createdAt: Date;
  dateFrom: Date;
  dateTo: Date;
  image: string;
  date_from: string;
  date_to: string;
}

const CalendarHome: React.FC<CalendarHomeProps> = ({ planId }) => {
  const [tripDetails, setTripDetails] = useState<Plan>();
  const [open, setOpen] = useState(false);
  const [isAddTripMemberOpen, setAddTripMemberOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    fetchTrip();
  }, [planId]);

  const fetchTrip = async () => {
    try {
      const response = await axios.get(`/plan/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setTripDetails(response.data);
    } catch (error) {
      console.error("Failed to fetch plan:", error);
    }
  };

  return (
    <ThemeProvider theme={typographyTheme}>
      <CssBaseline />
      <Box
        sx={{
          backgroundColor: "#f8f9fa", // Light grey background
          height: "100vh", // Full viewport height
          // overflow: "hidden", // Prevent scrolling
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "13px", // Padding for better spacing
        }}
      >
        <Grid container justifyContent="center" alignItems="center">
          <Grid item xs={12} md={10}>
            <Card
              sx={{
                boxShadow: 3, // Increased shadow for depth
                borderRadius: 3, // Slightly more rounded corners
                borderColor: "divider",
                backgroundColor: "#fff",
                maxHeight: "90vh", // Max height to fit within the viewport
                overflowY: "auto", // Scroll within the card if content overflows
                padding: 2,
              }}
            >
              <Box position="relative">
                <CardMedia
                  component="img"
                  height="250"
                  image={tripDetails?.image || "https://source.unsplash.com/random/800x600?alps"}
                  alt="Trip Image"
                  sx={{
                    width: "100%",
                    objectFit: "cover",
                    borderRadius: "12px 12px 0 0", // Round top corners of the image
                  }}
                />
                <IconButton
                  onClick={handleClickOpen}
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    color: "white",
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    "&:hover": {
                      backgroundColor: "rgba(0, 0, 0, 0.6)",
                    },
                  }}
                >
                  <CropOriginalIcon />
                </IconButton>
              </Box>

              <CardContent>
                <Typography
                  color="primary"
                  variant="h5"
                  sx={{ fontWeight: "bold", marginBottom: 2 }}
                >
                  {tripDetails?.name || "Trip Title"}
                </Typography>
                <Typography
                  sx={{ color: "grey.600", marginBottom: 4 }}
                  variant="body1"
                >
                  {tripDetails?.description || "Sample description goes here."}
                </Typography>
                <Typography
                  sx={{ color: "#00485b", fontWeight: "medium", marginBottom: 2 }}
                >
                  {tripDetails
                    ? `${new Date(tripDetails.date_from).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })} - ${new Date(tripDetails.date_to).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                      })}`
                    : "Date range"}
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Typography
                      sx={{ color: "grey.700", marginBottom: 1 }}
                      variant="h6"
                      align="center"
                    >
                      <PhoneIcon sx={{ color: "#00485b", marginRight: 1 }} /> Phone
                      numbers
                    </Typography>
                    <List>
                      {/* Mocked Data: Replace with dynamic data */}
                      {tripDetails?.phoneNumbers?.map((phone, index) => (
                        <ListItem key={index}>
                          <ListItemText
                            primary={`${phone.name}: ${phone.number}`}
                            align="center"
                          />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography
                      sx={{ color: "grey.700", marginBottom: 1 }}
                      variant="h6"
                      align="center"
                    >
                      <LocationOnOutlinedIcon
                        sx={{ color: "#deae68", marginRight: 1 }}
                      />
                      Addresses
                    </Typography>
                    <List>
                      {/* Mocked Data: Replace with dynamic data */}
                      {tripDetails?.addresses?.map((address, index) => (
                        <ListItem key={index}>
                          <ListItemText primary={address} align="center" />
                        </ListItem>
                      ))}
                    </List>
                  </Grid>
                </Grid>
                <Box display="flex" justifyContent="center" marginTop={2}>
                  <ThemeProvider theme={buttonTheme}>
                    <IconButton
                      aria-label="add person"
                      onClick={() => setAddTripMemberOpen(true)}
                      sx={{
                        backgroundColor: "#00485b",
                        color: "white",
                        "&:hover": {
                          backgroundColor: "#deae68",
                          color: "#00485b",
                        },
                      }}
                    >
                      <PersonAddAltOutlinedIcon />
                    </IconButton>
                  </ThemeProvider>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
      <AddTripMember
        open={isAddTripMemberOpen}
        setOpen={setAddTripMemberOpen}
        trip_id={planId}
      />
    </ThemeProvider>
  );
};

export default CalendarHome;
