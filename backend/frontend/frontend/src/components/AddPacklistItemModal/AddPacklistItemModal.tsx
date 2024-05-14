// EditPackingListItemModal.tsx
import React, { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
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

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  p: 4,
  borderRadius: 2,
};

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

  useEffect(() => {
    setItem(itemDetails.item);
    setQuantity(itemDetails.quantity);
    setPacked(itemDetails.packed);
    setPackedBy(itemDetails.packed_by);
  }, [itemDetails]);

  const [error, setError] = useState<string>("");
  const [userData, setUserData] = useState<AppUser>();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const Data = await userService.getUserData();
        console.log(Data.user);
        setUserData(Data.user);
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };

    fetchUserData();
  }, []);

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

    if (!userData) {
      setError("Failed to save changes. Please try again.");
      return;
    }
    if (itemDetails.id) {
      // Update existing item
      console.log("packeb by", packed_by.user_id);
      if (!itemDetails.packed && packed) {
        setPackedBy(userData);
        console.log("TODO: set packed by to current logged in user");
      }
      try {
        const response = await axios.put(
          `/edit-packing-list-item/${itemDetails.id}/`,
          {
            item: item,
            quantity: quantity,
            packed: packed,
            packing_list: packingListId,
            // packed_by: packed_by,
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

  if (!open) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={modalStyle}>
        <Typography
          variant="h6"
          component="h2"
          sx={{ color: "#00458b", textAlign: "center" }}
        >
          Edit Packing List Item
        </Typography>
        <form className="modal-form" onSubmit={handleSubmit}>
          <TextField
            label="Item Name"
            variant="outlined"
            fullWidth
            margin="normal"
            value={item}
            onChange={(e) => setItem(e.target.value)}
          />
          <TextField
            label="Quantity"
            type="number"
            variant="outlined"
            fullWidth
            margin="normal"
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={packed}
                onChange={(e) => setPacked(e.target.checked)}
              />
            }
            label="Packed"
          />
          <Button type="submit" variant="contained" sx={{ mt: 2 }}>
            Save Changes
          </Button>
          {itemDetails.id && (
            <Button
              onClick={handleDelete}
              variant="contained"
              color="error"
              sx={{ mt: 2, ml: 2 }}
            >
              Delete
            </Button>
          )}
          <Button onClick={onClose} variant="outlined" sx={{ mt: 2, ml: 2 }}>
            Close
          </Button>
        </form>
        {error && <Typography color="error">{error}</Typography>}
      </Box>
    </Modal>
  );
};

export default EditModal;
