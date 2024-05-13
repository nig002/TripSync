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
import DeleteIcon from "@mui/icons-material/Delete";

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

interface Expense {
  id: number;
  name: string;
  description: string;
  cost: number;
  owner: number;
  split: boolean;
}

interface EditExpenseProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  curr_expense: Expense | null;
}

const EditExpence: React.FC<EditExpenseProps> = ({
  open,
  setOpen,
  curr_expense,
}) => {
  const [amount, setAmount] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [split, setSplit] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const handleClose = () => {
    setOpen(false);
    setAmount("");
    setTitle("");
    setDescription("");
    setSplit(false);
  };

  const handleSubmitEditExpense = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    console.log("submitting AAAAAWGJTHHTHTHTHTHH");
    console.log(amount, title, description, split);
    if (!curr_expense) {
      setError("No expense to edit");
      return;
    }

    try {
      const response = await axios.put(`/edit-expense/${curr_expense.id}/`, {
        cost: amount,
        name: title,
        description: description ? description : "",
        split: split,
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

  const handleDeleteExpense = () => {
    console.log("Not implemented");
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
            Edit expense
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmitEditExpense}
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
              // required
              style={{
                width: "100%",
                padding: "18.5px 14px",
                outlineColor: "#00458b",
              }}
            />
            <FormGroup>
              <FormControlLabel
                // required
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

            <Box
              sx={{
                justifyContent: "center",
                display: "flex",
                flexDirection: "row",
                gap: 1,
              }}
            >
              <ThemeProvider theme={buttonTheme}>
                <Button
                  onClick={handleDeleteExpense}
                  variant="outlined"
                  color="primary"
                  sx={{ width: "75px" }}
                >
                  <DeleteIcon sx={{ scale: "80%" }} />
                  {/* Delete */}
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  sx={{ width: "75px" }}
                >
                  Save
                </Button>
              </ThemeProvider>
            </Box>
          </Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default EditExpence;
