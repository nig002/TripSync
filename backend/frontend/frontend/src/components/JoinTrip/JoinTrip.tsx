import { useState } from "react";
import axios from "axios";
import {
  Backdrop,
  Box,
  Modal,
  Fade,
  Typography,
  Button,
  TextField,
  Alert,
  ThemeProvider,
} from "@mui/material";
import ModalClose from "@mui/joy/ModalClose";
import { buttonTheme } from "../../themes/customTheme";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#ffffff",
  color: "#00458b",
  borderRadius: 5,
  boxShadow: 24,
  p: 4,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

interface JoinTripProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  refreshTiles: () => void;
}

const JoinTrip: React.FC<JoinTripProps> = ({
  open,
  setOpen,
  refreshTiles,
}) => {
  const [code, setCode] = useState("");
  const [user_id, setUserId] = useState(1); // Replace 1 with the actual user ID
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
    setCode("");
    setError(null);
  };

  const handleSubmitJoinTrip = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    if (code.length != 12) {
      setError("Invalid code format");
      return;
    }
    if (!user_id) {
      setError("User not found");
      return;
    }

    try {
      const response = await axios.post(`/join-trip/${code}/`);
      console.log(response.data);

      if (response.status >= 200 && response.status < 300) {
        setOpen(false);
        refreshTiles();
      } else {
        setError("Failed to join trip");
        throw new Error("Failed to join trip");
      }
    } catch (error) {
      setError("Failed to join trip");
      console.error(error);
    }
  };

  return (
    <Modal
      aria-labelledby="transition-modal-title"
      aria-describedby="transition-modal-description"
      open={open}
      onClose={handleClose}
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          timeout: 500,
        },
      }}
    >
      <Fade in={open}>
        <Box sx={style}>
          <ModalClose
            onClick={handleClose}
            variant="plain"
            sx={{ m: 1, background: "transparent" }}
          />
          <Typography
            id="transition-modal-title"
            variant="h5"
            component="h2"
            marginBottom={2}
          >
            Join New Trip
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmitJoinTrip}
            className="modal-form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              label="Trip Code"
              placeholder="Trip Code"
              required
              fullWidth
              error={code.length !== 12 && code.length > 0}
              helperText={
                code.length !== 12 &&
                code.length > 0 &&
                "Code must be 12 characters"
              }
            />

            {error && <Alert severity="error">{error}</Alert>}

            <ThemeProvider theme={buttonTheme}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ width: "75px" }}
              >
                Join
              </Button>
            </ThemeProvider>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default JoinTrip;
