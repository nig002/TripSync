import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  TextField,
  Typography,
  IconButton,
  Switch,
  styled,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import CloseIcon from "@mui/icons-material/Close";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import RemoveCircleOutlineIcon from "@mui/icons-material/RemoveCircleOutline";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import axios from "axios";
import { userService } from "../../utils/userService";

interface Props {
  open: boolean;
  onClose: () => void;
  refreshPackingLists: () => void;
  itemDetails: any;
  packingListId: number;
}

interface PackingListItem {
  id: number;
  item: string;
  quantity: number;
  packed: boolean;
  packed_by: AppUser;
}

interface AppUser {
  user_id: number;
  username: string;
  email: string;
  picture_index: number;
}

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  ".MuiFormControlLabel-label": {
    color: theme.palette.text.primary,
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
  },
  ".MuiSwitch-root": {
    color: theme.palette.primary.main,
  },
  ".MuiSvgIcon-root": {
    marginRight: theme.spacing(1),
  },
}));

const EditModal: React.FC<Props> = ({
  open,
  onClose,
  refreshPackingLists,
  itemDetails,
  packingListId,
}) => {
  const [item, setItem] = useState(itemDetails.item);
  const [quantity, setQuantity] = useState(itemDetails.quantity);
  const [packed, setPacked] = useState(itemDetails.packed);
  const [packed_by, setPackedBy] = useState(itemDetails.packed_by);
  const [error, setError] = useState<string>("");
  const [userId, setCurrentUserId] = useState<number | null>(null);
  const [changePackedBy, setChangePackedBy] = useState<boolean>(false);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setCurrentUserId(data.user.user_id);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
    setChangePackedBy(false);
  }, [open]);

  useEffect(() => {
    setItem(itemDetails.item);
    setQuantity(itemDetails.quantity);
    setPacked(itemDetails.packed);
    setPackedBy(itemDetails.packed_by);
  }, [itemDetails]);

  const handleDelete = async () => {
    if (itemDetails.id) {
      try {
        const response = await axios.delete(
          `/delete-packing-list-item/${itemDetails.id}/`
        );

        if (response.status >= 200 && response.status < 300) {
          refreshPackingLists();
          onClose();
        } else {
          throw new Error("Failed to delete packing list item");
        }
      } catch (error) {
        console.error("Error deleting packing list item:", error);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    if (quantity < 1) {
      setError("Quantity must be at least 1");
      return;
    }

    if (packingListId < 0) {
      setError("No packing list selected");
      return;
    }
    if (itemDetails.id) {
      if (changePackedBy) {
        console.log("Changing packed by before post");
      } else {
        console.log("Not changing packed by before post");
        console.log("Packed by:", packed_by);
      }

      try {
        const response = await axios.put(
          `/edit-packing-list-item/${itemDetails.id}/`,
          {
            item: item,
            quantity: quantity,
            packed: packed,
            packing_list: packingListId,
            packed_by: changePackedBy ? userId : packed_by.user_id,
          }
        );
        if (response.status >= 200 && response.status < 300) {
          refreshPackingLists();
          onClose();
        } else {
          throw new Error("Failed to save changes. Please try again.");
        }
      } catch (error) {
        console.error("Failed to save changes:", error);
        setError("Failed to save changes. Please try again.");
      }
      return;
    }

    try {
      const response = await axios.post(`/add-packing-list-item/`, {
        item: item,
        quantity: quantity,
        packed: packed,
        packing_list: packingListId,
        packed_by: packed_by,
      });
      if (response.status >= 200 && response.status < 300) {
        refreshPackingLists();
        onClose();
      } else {
        throw new Error("Failed to save changes. Please try again.");
      }
    } catch (error) {
      console.error("Failed to add or update packing list item:", error);
      setError("Failed to save changes. Please try again.");
    }
  };

  const handleSaveClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
  };

  const handleIncrement = () => {
    setQuantity((prevQuantity) => prevQuantity + 1);
  };

  const handleDecrement = () => {
    setQuantity((prevQuantity) => Math.max(1, prevQuantity - 1));
  };

  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      sx={{ "& .MuiDialog-paper": { padding: "10px", borderRadius: "20px" } }}
    >
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <DialogTitle>Edit Item</DialogTitle>
        <IconButton
          onClick={onClose}
          sx={{ position: "absolute", top: 10, right: 10 }}
        >
          <CloseIcon />
        </IconButton>
      </Box>
      <DialogContent>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Item Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            sx={{ marginTop: "-10px" }} // adjust this value to reduce the amount of padding
          />
          <Box
            display="flex"
            alignItems="center"
            justifyContent="center"
            marginY={2}
          >
            <Box flex="1" />
            <TextField
              label="Quantity"
              type="number"
              variant="outlined"
              value={quantity}
              InputProps={{
                readOnly: true,
                inputMode: "numeric",
                style: {
                  textAlign: "center",
                  MozAppearance: "textfield",
                },
              }}
              inputProps={{
                style: {
                  textAlign: "center",
                  appearance: "none",
                  "-webkit-appearance": "none",
                  "-moz-appearance": "textfield",
                },
              }}
              sx={{ width: "90px" }}
            />
            <Box flex="1" display="flex" justifyContent="flex-end">
              <IconButton onClick={handleDecrement}>
                <RemoveCircleOutlineIcon />
              </IconButton>
              <IconButton onClick={handleIncrement}>
                <AddCircleOutlineIcon />
              </IconButton>
            </Box>
          </Box>
          <Box display="flex" justifyContent="center">
            <FormControlLabel
              control={
                <Switch
                  checked={packed}
                  onChange={(e) => {
                    setPacked(e.target.checked);
                    setChangePackedBy(true);
                  }}
                />
              }
              label="Packed"
            />
          </Box>
          {error && <Typography color="error">{error}</Typography>}
        </form>
      </DialogContent>
      <DialogActions sx={{ justifyContent: "flex-end" }}>
        {itemDetails.id && (
          <Box marginRight="auto">
            <IconButton onClick={handleDelete} color="error">
              <DeleteIcon />
            </IconButton>
          </Box>
        )}
        <Button
          type="submit"
          variant="contained"
          onClick={handleSaveClick}
          startIcon={<SaveIcon />}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditModal;
