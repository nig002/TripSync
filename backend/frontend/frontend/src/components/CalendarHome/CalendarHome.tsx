import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
// import { Plan } from "../../utils/constants";
import CropOriginalIcon from "@mui/icons-material/CropOriginal";
import PhoneIcon from "@mui/icons-material/Phone";
import React, { useEffect, useState } from "react";
import { Container } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";

import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Grid,
  Tooltip,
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
import EditTripNameAndDescription from "../EditTripNameAndDescription/EditTripNameAndDescription";
import axios from "axios";
import { Edit } from "@mui/icons-material";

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
  description: string;
}

interface groupMember {
  username: string;
  image_path: string;
  phone: string;
}

const CalendarHome: React.FC<CalendarHomeProps> = ({ planId }) => {
  // State to hold trip details
  const [tripDetails, setTripDetails] = useState<Plan>();

  const [isAddTripMemberOpen, setAddTripMemberOpen] = useState(false);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [groupMembers, setGroupMembers] = useState<groupMember[]>([]);

  const closeEditModal = () => {
    setEditModalOpen(false);
    fetchTrip();
  };

  useEffect(() => {
    console.log("LENGTH of groupmembers list: " + groupMembers.length);
    console.log(groupMembers);
  }, [groupMembers]);

  const fetchGroupMembers = async () => {
    try {
      console.log("fetching group members for plan", planId);
      const response = await axios.get(`/MemberInfoByPlanID/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setGroupMembers(response.data.members);
    } catch (error) {
      console.error("Failed to fetch group members:", error);
    }
  };

  useEffect(() => {
    fetchTrip();
    fetchGroupMembers();
  }, [planId]);

  const fetchTrip = async () => {
    try {
      console.log("fetching planid trip details", planId);
      const response = await axios.get(`/plan/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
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
                    {groupMembers.map((member, index) => (
                      <Grid item key={index}>
                        <Tooltip title={member.username}>
                          <img
                            src="/static/hinduMale.png"
                            alt={member.username}
                            style={{ width: "25px", borderRadius: "50%" }}
                          />
                        </Tooltip>
                      </Grid>
                    ))}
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
            <CardContent
              sx={{
                ":hover .edit-icon": {
                  opacity: 1,
                },
              }}
            >
              <Typography
                color="primary"
                variant="h5"
                style={{ fontWeight: "bold", marginBottom: "12px" }}
              >
                {tripDetails && tripDetails.name ? tripDetails.name : ""}{" "}
                <IconButton
                  onClick={() => {
                    setEditModalOpen(true);
                  }}
                  sx={{
                    // display: "flex",
                    // justifyContent: "flex-end",
                    // alignItems: "flex-end",
                    // marginRight: "-10px",
                    ".edit-icon": {
                      // Applying initial style using a class
                      opacity: 0,
                      transition: "opacity 150ms ease-in-out",
                      color: "#A9A9A9",
                    },
                  }}
                >
                  <EditIcon
                    fontSize="small"
                    style={{ color: "#A9A9A9" }}
                    className="edit-icon"
                  />
                </IconButton>
              </Typography>
              <Container maxWidth="sm" style={{ marginBottom: "52px" }}>
                {tripDetails && tripDetails.description ? (
                  <Typography>{tripDetails.description}</Typography>
                ) : (
                  "Add description by clicking the pencil icon"
                )}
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
      <EditTripNameAndDescription
        onClose={closeEditModal}
        open={isEditModalOpen}
        trip_id={planId}
        trip_name={tripDetails?.name ?? ""}
        trip_description={tripDetails?.description ?? ""}
      />
    </ThemeProvider>
  );
};

export default CalendarHome;
