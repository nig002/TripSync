import { useState } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ModalClose from "@mui/joy/ModalClose";
import Alert from "@mui/material/Alert";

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

interface CreateExpenseProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CreateExpence: React.FC<CreateExpenseProps> = ({ open, setOpen }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmitCreateExpense = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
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
            variant="h6"
            component="h2"
            marginBottom={2}
          >
            Add expense
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmitCreateExpense}
            className="modal-form"
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              label="Amount"
              placeholder="0"
              required
              fullWidth
            />
            <TextField
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              label="Title"
              placeholder="Title"
              required
              fullWidth
            />
            <TextField
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              label="Description"
              placeholder="Description"
              required
              fullWidth
            />

            {error && <Alert severity="error">{error}</Alert>}

            <Button type="submit" variant="contained" color="primary">
              Add
            </Button>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default CreateExpence;
