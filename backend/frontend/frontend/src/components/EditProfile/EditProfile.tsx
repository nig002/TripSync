import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Alert, Avatar, Snackbar, TextField } from "@mui/material";
import ProfilePictureModal from "../ProfilePicture/ProfilePicture";
import { userService } from "../../utils/userService";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import "./EditProfile.css";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";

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
  const [profilePicture, setProfilePicture] = useState(
    userProfile.profilePicture
  );
  const [email, setEmail] = useState(userProfile.email);
  const [username, setUsername] = useState(userProfile.username);
  const [phoneNumber, setPhoneNumber] = useState(userProfile.phoneNumber);
  const [fullName, setFullName] = useState(userProfile.fullName);

  const [isProfilePictureModalOpen, setProfilePictureModalOpen] =
    useState(false);

  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSnackbarOpen, setSnackbarOpen] = useState(false);

  useEffect(() => {
    setProfilePicture(userProfile.profilePicture);
    setEmail(userProfile.email);
    setUsername(userProfile.username);
    setPhoneNumber(userProfile.phoneNumber);
    setFullName(userProfile.fullName);
  }, [userProfile]);

  const handleSaveChanges = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaveError(null);
    try {
      await userService.updateUserData({
        username: username,
        email: email,
        picture_index: profilePicture,
        phone_number: phoneNumber,
        full_name: fullName,
      });
    } catch (error) {
      setSaveError("Failed to save profile. Try again.");
      return;
    }
    setSnackbarOpen(true);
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

  const handleCloseSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setSnackbarOpen(false);
  };

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <form className="modal-form" onSubmit={handleSaveChanges}>
            <Box sx={{ position: "relative", display: "inline-flex" }}>
              <Avatar
                className="profile-icon"
                onClick={handleProfilePictureClick}
                alt={username}
                src={profilePictures[profilePicture].path}
                sx={{
                  width: 100,
                  height: 100,
                  left: 118,
                  cursor: "pointer",
                  alignSelf: "center",
                }}
              />
              <IconButton
                sx={{
                  position: "absolute",
                  bottom: 0,
                  right: 31,
                  backgroundColor: "white",
                  "&:hover": {
                    backgroundColor: "white",
                  },
                }}
                onClick={handleProfilePictureClick}
              >
                <EditIcon />
              </IconButton>
            </Box>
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
            <TextField
              type="text"
              id="fullName"
              label="Full name"
              placeholder="Full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              fullWidth
              margin="normal"
            />
            <TextField
              type="tel"
              id="phoneNumber"
              label="Phone number"
              placeholder="Phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              fullWidth
              margin="normal"
            />

            {saveError && <Alert severity="error">{saveError}</Alert>}

            <Button type="submit" variant="contained">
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

      <Snackbar
        open={isSnackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseSnackbar}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Profile updated!
        </Alert>
      </Snackbar>
    </>
  );
};

export default EditProfileModal;
