import React, { useEffect, useState } from "react";
import EditProfileModal from "../../components/EditProfile/EditProfile";
import TripList from "../../components/TripList/TripList";
import { Avatar } from "@mui/material";
import { userService } from "../../utils/userService";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { Button } from "@mui/material";
import "./Profile.css";

import { ThemeProvider } from "@mui/material/styles";
import buttonTheme from "../../themes/buttonTheme";

const ProfilePage: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
        setEmail(data.user.email);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  });

  const handleOpenEditModal = () => {
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  if (isAuthenticated) {
    return (
      <div className="profile-page">
        <h1 className="profile-title">Profile</h1>
        <div className="profile-header">
          <Avatar
            className="profile-icon"
            alt={username}
            src={profilePictures[profilePicture].path}
            sx={{ width: 170, height: 170 }}
          />
          <p>{username}</p>
          <p>{email}</p>
        </div>
        <ThemeProvider theme={buttonTheme}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleOpenEditModal}
          >
            Edit Profile
          </Button>
        </ThemeProvider>
        <EditProfileModal
          open={isEditModalOpen}
          onClose={handleCloseEditModal}
          userProfile={{
            profilePicture: profilePicture,
            username: username,
            email: email,
          }}
        />
        <div className="trips-section">
          <h2 className="profile-title">Your trips</h2>
          <TripList />
        </div>
      </div>
    );
  } else {
    return (
      <div>
        <h4>You must be logged in to access this page</h4>
      </div>
    );
  }
};

export default ProfilePage;
