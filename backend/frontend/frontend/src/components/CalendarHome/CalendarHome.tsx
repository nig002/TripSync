import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import { Plan } from "../../utils/constants";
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
} from "@mui/material";
import { buttonTheme, typographyTheme } from "../../themes/customTheme";
import PersonAddAltOutlinedIcon from "@mui/icons-material/PersonAddAltOutlined";
import AddTripMember from "../AddTripMember/AddTripMember";
import axios from "axios";

// Mock data simulating a response from the backend
// const mockTripDetails = {
//   image: "https://source.unsplash.com/random/800x600?alps",
//   title: "Adventure in the Alps",
//   description:
//     "Join us for an unforgettable adventure in the Alps with breathtaking views and thrilling hikes.",
//   groupMembers: ["Alice", "Bob", "Charlie"],
//   phoneNumbers: [
//     { name: "Alice", number: "+123456789" },
//     { name: "Bob", number: "+987654321" },
//   ],
//   addresses: ["123 Alpine Road", "789 Mountain Blvd"],
//   date: "1 May - 15 May",
// };

// interface PhoneNumber {
//   name: string;
//   number: string;
// }

// interface TripDetails {
//   image: string;
//   title: string;
//   description: string;
//   groupMembers: string[];
//   phoneNumbers: PhoneNumber[];
//   addresses: string[];
//   date: string;
// }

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
  // State to hold trip details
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
  }, [planId]); // Dependency on planId to refetch when it changes

  const fetchTrip = async () => {
    try {
      console.log("fetching planid trip details", planId);
      const response = await axios.get(`/plan/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      console.log("DATA ÅÅÅÅÅÅÅÅÅ fetched:", response.data);
      // console.log("DEBUG EXPENSES: Expenses fetched:", response.data);
      setTripDetails(response.data);
    } catch (error) {
      console.error("Failed to fetch plan:", error);
    }
  };

  return (
    <ThemeProvider theme={typographyTheme}>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Card elevation={0}>
            <Box position="relative">
              <CardMedia
                component="img"
                height="162"
                // image={tripDetails?.image}
                image={`https://source.unsplash.com/random/800x600?alps`}
                alt="Trip Image"
                style={{
                  width: "97%",
                  objectFit: "cover",
                  margin: "auto",
                  borderTopLeftRadius: "10px",
                  borderTopRightRadius: "10px",
                }}
              />
              <IconButton
                onClick={handleClickOpen}
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  zIndex: 10,
                  color: "white",
                  marginRight: "10px",
                }}
              >
                <CropOriginalIcon />
              </IconButton>
            </Box>

            <Box p={1}>
              <Grid
                container
                justifyContent="space-between"
                alignItems="center"
              >
                <Grid item>
                  <Typography color="grey" sx={{ marginLeft: "10px" }}>
                    {new Date(tripDetails?.date_from || "").toLocaleDateString(
                      "en-GB",
                      { day: "numeric", month: "short" }
                    )}{" "}
                    -{" "}
                    {new Date(tripDetails?.date_to || "").toLocaleDateString(
                      "en-GB",
                      { day: "numeric", month: "short" }
                    )}
                  </Typography>
                </Grid>
                <Grid item>
                  <Grid container spacing={1}>
                    {/* {tripDetails.groupMembers.map((member, index) => (
                      <Grid item key={index}>
                        <img
                          src="/static/hinduMale.png"
                          alt={member}
                          style={{ width: "25px", borderRadius: "50%" }}
                        />{" "}
                      </Grid>
                    ))} */}
                    <ThemeProvider theme={buttonTheme}>
                      <IconButton
                        aria-label="add person"
                        style={{ marginTop: "2px" }}
                        onClick={() => setAddTripMemberOpen(true)}
                      >
                        <PersonAddAltOutlinedIcon />
                      </IconButton>
                    </ThemeProvider>
                  </Grid>
                </Grid>
              </Grid>
            </Box>
            <CardContent>
              <Typography
                color="primary"
                variant="h5"
                style={{ fontWeight: "bold", marginBottom: "12px" }}
              >
                {tripDetails && tripDetails.name ? tripDetails.name : ""}{" "}
              </Typography>
              <Container maxWidth="sm" style={{ marginBottom: "52px" }}>
                {/* <Typography>{tripDetails.description}</Typography> */}
                <Typography>Sample description Irure nisi ex incididunt reprehenderit velit. Laborum aute pariatur dolore magna tempor ad duis magna amet quis excepteur anim. Eiusmod mollit ipsum qui Lorem laborum Lorem do mollit elit sint qui ut sit.</Typography>
              </Container>
              <List>
                <Grid
                  container
                  spacing={2}
                  alignItems="flex-start"
                  justifyContent="center"
                >
                  <Grid item xs={6}>
                    <Typography color="grey" variant="h6" align="center">
                      <PhoneIcon color="primary" /> Phone numbers
                    </Typography>
                    {/* {tripDetails.groupMembers.map((member, index) => {
                      // Find the phone number for the current member
                      const phoneNumber = tripDetails.phoneNumbers.find(
                        (phone) => phone.name === member
                      );

                      return (
                        <ListItem key={index}>
                          <ListItemText
                            primary={
                              phoneNumber
                                ? `${phoneNumber.name}: ${phoneNumber.number}`
                                : `${member}: N/A`
                            }
                            align="center"
                          />
                        </ListItem>
                      );
                    })} */}
                  </Grid>
                  <Grid item xs={6}>
                    <Typography color="grey" variant="h6" align="center">
                      <LocationOnOutlinedIcon color="secondary" />
                      Addresses
                    </Typography>
                    {/* {tripDetails.addresses.map((address, index) => (
                      <ListItem key={index}>
                        <ListItemText primary={address} align="center" />
                      </ListItem>
                    ))} */}
                  </Grid>
                </Grid>
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Modal for adding trip members */}
      <AddTripMember
        open={isAddTripMemberOpen}
        setOpen={setAddTripMemberOpen}
        trip_id={planId} 
      />
    </ThemeProvider>
  );
};

export default CalendarHome;
