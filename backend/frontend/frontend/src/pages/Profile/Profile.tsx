import {
  Box,
  Container,
  Typography,
  Grid,
  Avatar,
  Button,
  ThemeProvider,
} from "@mui/material";
import { Edit, AccountCircle, Email, Phone } from "@mui/icons-material"; // Import icons
import React, { useEffect, useState } from "react";
import EditProfileModal from "../../components/EditProfile/EditProfile";
import TripList from "../../components/TripList/TripList";
import AccessDeniedPage from "../AccessDenied/AccessDenied";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { profilePictures } from "../../utils/constants";
import { userService } from "../../utils/userService";
import { buttonTheme } from "../../themes/customTheme";

const ProfilePage: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [fullName, setFullName] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
        setEmail(data.user.email);
        setPhoneNumber(data.user.phone_number);
        setFullName(data.user.full_name);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  }); // Add dependency array

  const handleOpenEditModal = () => {
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  if (isAuthenticated) {
    return (
      <Container>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Box
              className="profile-header"
              display="flex"
              alignItems="center"
              flexDirection="column"
              gap={2}
              sx={{
                backgroundColor: "#f5f5f5",
                p: 3,
                borderRadius: 2,
                maxHeight: "500px", // Set the maximum height you want
                overflowY: "auto", // Enable vertical scrolling if needed
              }}
            >
              <Avatar
                className="profile-icon"
                alt={username}
                src={profilePictures[profilePicture].path}
                sx={{ width: 170, height: 170 }}
              />
              <Typography variant="h5" sx={{ color: "#00485b" }}>
                {username}
              </Typography>
              <Typography variant="body1">
                <AccountCircle sx={{ mr: 1 }} />
                {fullName}
              </Typography>
              <Typography variant="body1">
                <Phone sx={{ mr: 1 }} />
                Nr: {phoneNumber}
              </Typography>
              <Typography variant="body1">
                <Email sx={{ mr: 1 }} />
                {email}
              </Typography>

              <ThemeProvider theme={buttonTheme}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleOpenEditModal}
                  sx={{ mt: 2 }}
                  startIcon={<Edit />}
                >
                  Edit Profile
                </Button>
              </ThemeProvider>
            </Box>
          </Grid>
          <Grid item xs={12} md={8}>
            <Box
              className="trips-section"
              sx={{
                backgroundColor: "#f5f5f5",
                p: 3,
                borderRadius: 2,
                maxHeight: "500px", // Set the maximum height you want
                overflowY: "auto", // Enable vertical scrolling if needed
              }}
            >
              <Typography variant="h4" sx={{ color: "#00485b", mb: 2 }}>
                Your Trips
              </Typography>
              <TripList refreshedTiles={() => {}} reloadTiles={false} />
            </Box>
          </Grid>
        </Grid>
        <EditProfileModal
          open={isEditModalOpen}
          onClose={handleCloseEditModal}
          userProfile={{
            profilePicture: profilePicture,
            username: username,
            email: email,
            phoneNumber: phoneNumber,
            fullName: fullName,
          }}
        />
      </Container>
    );
  } else {
    return <AccessDeniedPage />;
  }
};

export default ProfilePage;
