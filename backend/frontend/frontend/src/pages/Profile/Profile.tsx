import React, { useEffect, useState } from "react";
import EditProfileModal from "../../components/EditProfile/EditProfile";
import TripList from "../../components/TripList/TripList";
import AccessDeniedPage from "../AccessDenied/AccessDenied";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { profilePictures } from "../../utils/constants";
import { userService } from "../../utils/userService";
import { Avatar } from "@mui/material";
import { Button } from "@mui/material";
import "./Profile.css";

import { ThemeProvider } from "@mui/material/styles";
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
            phoneNumber: phoneNumber,
            fullName: fullName,
          }}
        />
        <div className="trips-section">
          <h2 className="profile-title">Your trips</h2>
          <TripList refreshedTiles={() => {}} reloadTiles={false} />
        </div>
      </div>
    );
  } else {
    return <AccessDeniedPage />;
  }
};

export default ProfilePage;
