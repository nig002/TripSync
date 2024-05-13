import { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Modal,
  Typography,
  Button,
  TextField,
  Alert,
  ThemeProvider,
  TextareaAutosize,
  Snackbar,
} from "@mui/material";
import { buttonTheme } from "../../themes/customTheme";
import DeleteIcon from "@mui/icons-material/Delete";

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

const EditEventModal = ({
  open,
  onClose,
  eventDetails,
  dateID,
  fetchCalendarItems,
}: {
  open: boolean;
  onClose: () => void;
  eventDetails: any;
  dateID: number;
  fetchCalendarItems: () => void;
}) => {
  const [title, setTitle] = useState(eventDetails.title);
  const [timeFrom, settimeFrom] = useState(eventDetails.time_from);
  const [timeTo, settimeTo] = useState(eventDetails.time_to);
  const [description, setDescription] = useState(eventDetails.description);

  const [editSnackbarOpen, setEditSnackbarOpen] = useState(false);
  const [deleteSnackbarOpen, setDeleteSnackbarOpen] = useState(false);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setTitle(eventDetails.title);
    settimeFrom(eventDetails.time_from);
    settimeTo(eventDetails.time_to);
    setDescription(eventDetails.description);
  }, [eventDetails]);

  const handleDelete = async () => {
    if (eventDetails.id) {
      try {
        const response = await axios.delete(
          `/delete-calendar-item/${eventDetails.id}/`
        );

        if (response.status >= 200 && response.status < 300) {
          await fetchCalendarItems();
        } else {
          throw new Error("Failed to delete calendar item");
        }
      } catch (error) {
        console.error("Error deleting calendar item:", error);
      }
    }

    setDeleteSnackbarOpen(true);
    onClose(); // Close the modal after saving changes
  };

  const handleSaveChanges = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (dateID === -1) {
      console.error("No date selected.");
      return; // Stop the function if no date is selected
    }

    if (eventDetails.id) {
      try {
        const response = await axios.put(
          `/edit-calendar-item/${eventDetails.id}/`,
          {
            title: title,
            description: description,
            time_from: timeFrom,
            time_to: timeTo,
            calendar_date: dateID,
          }
        );

        if (response.status >= 200 && response.status < 300) {
          await fetchCalendarItems();
          setEditSnackbarOpen(true);
        } else {
          setError("Failed to add calendar item");
          throw new Error("Failed to add calendar item");
        }
      } catch (error) {
        setError("Failed to add calendar item");
        throw new Error("Error adding calendar item:");
      }
    } else {
      try {
        const response = await axios.post(`/add-calendar-item/`, {
          title: title,
          description: description,
          time_from: timeFrom,
          time_to: timeTo,
          calendar_date: dateID,
        });

        if (response.status >= 200 && response.status < 300) {
          await fetchCalendarItems();
        } else {
          setError("Failed to add calendar item");
          throw new Error("Failed to add calendar item");
        }
      } catch (error) {
        setError("Failed to add calendar item");
        throw new Error("Error adding calendar item:");
      }
    }

    onClose(); // Close the modal after sucsesfull completion
  };

  const handleCloseEditSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setEditSnackbarOpen(false);
  };

  const handleCloseDeleteSnackbar = (
    event?: React.SyntheticEvent | Event,
    reason?: string
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setDeleteSnackbarOpen(false);
  };

  return (
    <>
      <Modal
        open={open}
        onClose={() => {
          setError(null);
          onClose();
        }}
      >
        <Box sx={modalStyle}>
          <Typography
            variant="h6"
            component="h2"
            sx={{ color: "#00458b", textAlign: "center" }}
          >
            {eventDetails.id ? "Edit Event" : "Create Event"}
          </Typography>

          <Box
            component="form"
            onSubmit={handleSaveChanges}
            className="modal-form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              label="Title"
              placeholder="Title"
              required
              fullWidth
              sx={{ mt: 3 }}
            />
            <TextField
              type="time"
              id="timeFrom"
              value={timeFrom}
              onChange={(e) => settimeFrom(e.target.value)}
              label="Start time"
              required
              fullWidth
            />
            <TextField
              type="time"
              id="timeTo"
              value={timeTo}
              onChange={(e) => settimeTo(e.target.value)}
              label="End time"
              required
              fullWidth
            />
            <TextareaAutosize
              minRows={2}
              id="description"
              value={description}
              placeholder="Describe the event..."
              onChange={(e) => setDescription(e.target.value)}
              required
              style={{
                width: "100%",
                padding: "18.5px 14px",
                outlineColor: "#00458b",
              }}
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Box
              sx={{
                justifyContent: "center",
                display: "flex",
                flexDirection: "row",
                gap: 1,
              }}
            >
              <ThemeProvider theme={buttonTheme}>
                {eventDetails.id && (
                  <Button
                    onClick={handleDelete}
                    variant="outlined"
                    color="primary"
                    sx={{ width: "75px" }}
                  >
                    <DeleteIcon sx={{ scale: "80%" }} />
                  </Button>
                )}
                <Button type="submit" variant="contained" color="primary">
                  {eventDetails.id ? "Save" : "Create"}
                </Button>
              </ThemeProvider>
            </Box>
          </Box>
        </Box>
      </Modal>

      <Snackbar
        open={editSnackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseEditSnackbar}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Changes saved!
        </Alert>
      </Snackbar>
      <Snackbar
        open={deleteSnackbarOpen}
        autoHideDuration={4000}
        onClose={handleCloseDeleteSnackbar}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          Deleted!
        </Alert>
      </Snackbar>
    </>
  );
};

export default EditEventModal;
