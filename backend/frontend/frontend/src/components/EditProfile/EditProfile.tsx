import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { Alert, Avatar, TextField } from "@mui/material";
import ProfilePictureModal from "../ProfilePicture/ProfilePicture";
import { userService } from "../../utils/userService";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import "./EditProfile.css";

const modalStyle = {
  position: "absolute" as "absolute",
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
  const [profilePicture, setProfilePicture] = useState(userProfile.profilePicture);
  const [email, setEmail] = useState(userProfile.email);
  const [username, setUsername] = useState(userProfile.username);
  const [isProfilePictureModalOpen, setProfilePictureModalOpen] = useState(false);

  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setProfilePicture(userProfile.profilePicture);
    setEmail(userProfile.email);
    setUsername(userProfile.username);
  }, [userProfile]);

  const handleSaveChanges = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaveError(null);
    try {
      await userService.updateUserData({
        username: username,
        email: email,
        picture_index: profilePicture,
      });
    } catch (error) {
      setSaveError("Failed to save profile. Try again.");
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

  const handleClose = () => {
    onClose();
    setSaveError(null);
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <Typography
            variant="h6"
            component="h2"
            sx={{ color: "#00458b", textAlign: "center" }}
          >
            Edit Profile
          </Typography>
          <form className="modal-form" onSubmit={handleSaveChanges}>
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
            {/* <TextField
              type="email"
              id="email"
              label="Email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              margin="normal"
            /> */}
            <TextField
              type="text"
              id="username"
              label="Username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
              margin="normal"
            />

            {saveError && <Alert severity="error">{saveError}</Alert>}

            <Button type="submit" variant="contained" color="primary">
              Save Changes
            </Button>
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
