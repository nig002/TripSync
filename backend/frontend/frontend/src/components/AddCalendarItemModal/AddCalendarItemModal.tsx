import { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import "./AddCalendarItemModal.css";
import axios from "axios";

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
          console.log("data:", response.data);
          await fetchCalendarItems();
        } else {
          throw new Error("Failed to delete calendar item");
        }
      } catch (error) {
        console.error("Error deleting calendar item:", error);
      }
    }

    onClose(); // Close the modal after saving changes
  };

  const handleSaveChanges = async () => {
    if (dateID === -1) {
      console.error("No date selected.");
      return; // Stop the function if no date is selected
    }

    console.log("Adding calendar item for day", dateID);
    console.log("eventDetails id:", eventDetails.id);
    // if it has a id console log it
    console.log("eventDetails id:", eventDetails.id);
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
          console.log("data:", response.data);
          await fetchCalendarItems();
        } else {
          throw new Error("Failed to add calendar item");
        }
      } catch (error) {
        console.error("Error adding calendar item:", error);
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
          console.log("data:", response.data);
          await fetchCalendarItems();
        } else {
          throw new Error("Failed to add calendar item");
        }
      } catch (error) {
        console.error("Error adding calendar item:", error);
      }
    }

    onClose(); // Close the modal after saving changes
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ color: "#00458b", textAlign: "center" }}
        >
          Edit Event
        </Typography>
        <form className="modal-form">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <label htmlFor="timeFrom">Start time:</label>
          <input
            type="time"
            id="timeFrom"
            value={timeFrom}
            onChange={(e) => settimeFrom(e.target.value)}
          />
          <label htmlFor="timeTo">End time:</label>
          <input
            type="time"
            id="timeTo"
            value={timeTo}
            onChange={(e) => settimeTo(e.target.value)}
          />
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            placeholder="Describe the event..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Button onClick={handleSaveChanges}>Save Changes</Button>
          {eventDetails.id && <Button onClick={handleDelete}>Delete</Button>}
        </form>
      </Box>
    </Modal>
  );
};

export default EditEventModal;
