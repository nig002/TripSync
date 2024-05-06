import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Avatar } from "@mui/material";
import ProfilePictureModal from "../ProfilePicture/ProfilePicture";
import { userService } from "../../utils/userService";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import "./EditProfile.css";

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#ffffff",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
};

const EditProfileModal = ({
  open,
  onClose,
  userProfile,
}: {
  open: boolean;
  onClose: () => void;
  userProfile: any;
}) => {
  const [isProfilePictureModalOpen, setProfilePictureModalOpen] = useState(false);
  const [profilePicture, setProfilePicture] = useState(userProfile.profilePicture);
  const [email, setEmail] = useState(userProfile.email);
  const [username, setUsername] = useState(userProfile.username);

  useEffect(() => {
    setProfilePicture(userProfile.profilePicture);
    setEmail(userProfile.email);
    setUsername(userProfile.username);
  }, [userProfile]);

  const handleSaveChanges = async () => {
    try {
      const response = await userService.updateUserData({
          username: username,
          email: email,
          picture_index: profilePicture,
      });
    } catch (error) {
      console.error(error);
      return;
    }

    onClose();
  };

  const handleProfilePictureClick = () => {
    setProfilePictureModalOpen(true);
  };

  const handleProfilePictureSelect = (picture: ProfilePicture) => {
    setProfilePicture(picture.id);
    setProfilePictureModalOpen(false);
  };

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <Box sx={modalStyle}>
          <Typography
            variant="h6"
            component="h2"
            sx={{ color: "#00458b", textAlign: "center" }}
          >
            Edit Profile
          </Typography>
          <form className="modal-form">
            <Avatar
              className="profile-icon"
              onClick={handleProfilePictureClick}
              alt={username}
              src={profilePictures[profilePicture].path}
              sx={{
                width: 100,
                height: 100,
                cursor: "pointer",
                alignSelf: "center",
              }}
            />
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <Button onClick={handleSaveChanges}>Save Changes</Button>
          </form>
        </Box>
      </Modal>
      <ProfilePictureModal
        open={isProfilePictureModalOpen}
        onClose={() => setProfilePictureModalOpen(false)}
        onSelect={handleProfilePictureSelect}
      />
    </>
  );
};

export default EditProfileModal;
