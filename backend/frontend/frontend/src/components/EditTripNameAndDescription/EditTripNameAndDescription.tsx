import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { Alert, Avatar, Snackbar, TextField } from "@mui/material";
// import ProfilePictureModal from "../ProfilePicture/ProfilePicture";
import { userService } from "../../utils/userService";
// import { ProfilePicture, profilePictures } from "../../utils/constants";
// import "./EditProfile.css";
import EditIcon from "@mui/icons-material/Edit";
import IconButton from "@mui/material/IconButton";
import axios from "axios";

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

const EditTripNameAndDescription = ({
  open,
  onClose,
  trip_id,
  trip_name,
  trip_description,
}: {
  open: boolean;
  onClose: () => void;
  trip_id: number;
  trip_name: string;
  trip_description: string;
}) => {
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSaveChanges = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaveError(null);
    try {
      await axios.patch(`/updateTripTitleDescription/${trip_id}/`, {
        name: name,
        description: description,
      });
    } catch (error) {
      setSaveError("Failed to save profile. Try again.");
      return;
    }
    onClose();
  };

  useEffect(() => {
    setName(trip_name);
    setDescription(trip_description);
  }, [open]);

  const handleClose = () => {
    onClose();
    setSaveError(null);
  };
  const [name, setName] = useState(trip_name);
  const [description, setDescription] = useState(trip_description);

  useEffect(() => {
    setName(trip_name);
    setDescription(trip_description);
  }, [trip_name, trip_description]);

  return (
    <>
      <Modal open={open} onClose={handleClose}>
        <Box sx={modalStyle}>
          <form className="modal-form" onSubmit={handleSaveChanges}>
            <TextField
              type="text"
              id="name"
              label="Title"
              placeholder="Title"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              margin="normal"
            />

            <TextField
              type="text"
              id="description"
              label="Description"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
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
    </>
  );
};

export default EditTripNameAndDescription;
