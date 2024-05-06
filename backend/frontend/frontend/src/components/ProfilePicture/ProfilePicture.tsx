import { Modal, Box, Typography, Avatar } from "@mui/material";
import { ProfilePicture, profilePictures } from "../../utils/constants";

const profilePictureModalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  bgcolor: "#ffffff",
  color: "#00458b",
  boxShadow: 24,
  p: 4,
  borderRadius: 5,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

const ProfilePictureModal = ({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (picture: ProfilePicture) => void;
}) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={profilePictureModalStyle}>
        <Typography variant="h6" component="h2">
          Choose a Profile Picture
        </Typography>
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, marginTop: 2 }}>
          {profilePictures.map((picture, index) => (
            <Avatar
              key={index}
              src={picture.path}
              alt={`Profile Picture ${picture.id}`}
              sx={{ width: 100, height: 100, cursor: "pointer" }}
              onClick={() => onSelect(picture)}
            />
          ))}
        </Box>
      </Box>
    </Modal>
  );
};

export default ProfilePictureModal;
