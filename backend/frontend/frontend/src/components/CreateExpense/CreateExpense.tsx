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
  TextareaAutosize,
  ThemeProvider,
  FormGroup,
  FormControlLabel,
  Switch,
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

interface CreateExpenseProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  plan_id: number;
  user_id: number;
}

const CreateExpence: React.FC<CreateExpenseProps> = ({
  open,
  setOpen,
  plan_id,
  user_id,
}) => {
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [split, setSplit] = useState(false);
  // const [planId, setPlanId] = useState<number>(5);
  // const [user_id, setuser_id] = useState<number>(2);

  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
    setAmount("");
    setTitle("");
    setSplit(false);
    setDescription("");
  };

  const handleSubmitCreateExpense = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    console.log("submitting AAAAAWGJTHHTHTHTHTHH");
    console.log(amount, title, description, split);

    try {
      const response = await axios.post(`/add-expense/`, {
        cost: amount,
        name: title,
        description: description,
        split: split,
        owner: user_id,
        plan: plan_id,
      });
      if (response.status >= 200 && response.status < 300) {
        // TODO: update the expenses list
        handleClose();
      } else {
        throw new Error("Failed to add item");
      }

      // Handle the response here. For example, you might want to clear the form fields:
      setAmount("");
      setTitle("");
      setDescription("");
      setSplit(false);
    } catch (error) {
      // Handle the error here. For example, you might want to log it or show an error message.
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
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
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
            <TextareaAutosize
              minRows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              required
              style={{
                width: "100%",
                padding: "18.5px 14px",
                outlineColor: "#00458b",
              }}
            />
            <FormGroup>
              <FormControlLabel
                required
                control={
                  <Switch
                    defaultChecked
                    checked={split}
                    onChange={(e) => setSplit(e.target.checked)}
                    inputProps={{ "aria-label": "controlled" }}
                  />
                }
                label="Split"
                labelPlacement="start"
                sx={{ alignSelf: "flex-start" }}
              />
            </FormGroup>

            {error && <Alert severity="error">{error}</Alert>}

            <ThemeProvider theme={buttonTheme}>
              <Button type="submit" variant="contained" color="primary">
                Add
              </Button>
            </ThemeProvider>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default CreateExpence;
