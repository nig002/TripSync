// EditPackingListItemModal.tsx
import React, { useState, useEffect } from "react";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import axios from "axios";
import { userService } from "../../utils/userService";

interface Props {
  open: boolean;
  onClose: () => void;
  packingListId: number;
  refreshPackingLists: () => void;
}

interface PackingListItem {
  item: string;
  quantity: number;
  packed: boolean;
  packing_list: number;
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

const EditPackingListItemModal: React.FC<Props> = ({
  open,
  onClose,
  packingListId,
  refreshPackingLists,
}) => {
  const [itemDetails, setItemDetails] = useState<PackingListItem>({
    item: "",
    quantity: 1,
    packed: false,
    packing_list: packingListId,
  });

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setItemDetails({
      ...itemDetails,
      [name]:
        type === "checkbox"
          ? checked
          : name === "quantity"
          ? parseInt(value, 10) || 0
          : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(""); // Clear previous errors
    console.log("Submitting item details:", itemDetails);
    console.log("Packing list ID:", packingListId);
    console.log("appuser:", userData);
    if (!userData) {
      setError("Failed to save changes. Please try again.");
      return;
    }
    try {
      const response = await axios.post(`/add-packing-list-item/`, {
        item: itemDetails.item,
        quantity: itemDetails.quantity,
        packed: itemDetails.packed,
        packing_list: packingListId,
        packed_by: userData?.user_id,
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

  useEffect(() => {
    if (open) {
      // Reset item details when the modal is opened
      setItemDetails({ item: "", quantity: 1, packed: false });
    }
  }, [open]);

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
          <label htmlFor="item">Item Name:</label>
          <input
            type="text"
            id="item"
            name="item"
            value={itemDetails.item}
            onChange={handleChange}
            placeholder="Enter item name"
          />
          <label htmlFor="quantity">Quantity:</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            value={itemDetails.quantity.toString()}
            onChange={handleChange}
          />
          <label htmlFor="packed">Packed:</label>
          <input
            type="checkbox"
            id="packed"
            name="packed"
            checked={itemDetails.packed}
            onChange={handleChange}
          />
          <Button type="submit" sx={{ mt: 2 }}>
            Save Changes
          </Button>
          <Button onClick={onClose} sx={{ mt: 2 }}>
            Close
          </Button>
        </form>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </Box>
    </Modal>
  );
};

export default EditPackingListItemModal;
