import { useState } from "react";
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
  InputAdornment,
  IconButton,
  Snackbar,
} from "@mui/material";
import ModalClose from "@mui/joy/ModalClose";
import LinkIcon from "@mui/icons-material/Link";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import EmailIcon from "@mui/icons-material/Email";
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

interface AddTripMemberProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const AddTripMember: React.FC<AddTripMemberProps> = ({ open, setOpen }) => {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");

  const [isSnackbarOpen, setSnackbarOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
    setEmail("");
    setError(null);
  };

  const handleSubmitJoinTrip = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("Not implemented yet.");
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
            {/* <ModalClose
            onClick={handleClose}
            variant="plain"
            sx={{ m: 1, background: "transparent" }}
          /> */}
            <Typography
              id="transition-modal-title"
              variant="h5"
              component="h2"
              marginBottom={2}
            >
              Add New Trip Member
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
                placeholder="Copy Link"
                fullWidth
                InputProps={{
                  readOnly: true,
                  startAdornment: (
                    <InputAdornment position="start">
                      <LinkIcon />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mt: 2.8 }}>
                      <IconButton
                        onClick={() => {
                          navigator.clipboard.writeText(code);
                          setSnackbarOpen(true);
                        }}
                      >
                        <ContentCopyIcon />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Add by email"
                // required
                fullWidth
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />

              {error && <Alert severity="error">{error}</Alert>}

              <ThemeProvider theme={buttonTheme}>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  sx={{ width: "75px" }}
                >
                  Add
                </Button>
              </ThemeProvider>
            </Box>
          </Box>
        </Fade>
      </Modal>

      <Snackbar
        open={isSnackbarOpen}
        autoHideDuration={2000}
        onClose={handleCloseSnackbar}
        message="Copied to clipboard"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </>
  );
};

export default AddTripMember;
