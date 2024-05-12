// PackingList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PackingList.css";
import EditModal from "../AddPacklistItemModal/AddPacklistItemModal";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import { userService } from "../../utils/userService";
import { NavItem } from "react-bootstrap";
import {
  Avatar,
  Box,
  Button,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Paper,
  ThemeProvider,
  Typography,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

interface PackingList {
  id: number;
  name: string;
  private: boolean;
  items: PackingListItem[]; // Each packing list will hold its own items
}

interface PackingListItem {
  id: number;
  item: string;
  quantity: number;
  packed: boolean;
  packed_by: AppUser;
  packing_list: number;
}

interface AppUser {
  user_id: number;
  username: string;
  email: string;
  picture_index: number;
}

const PackingLists: React.FC<{ planId: number }> = ({ planId }) => {
  const [packingLists, setPackingLists] = useState<PackingList[]>([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<PackingListItem | null>(null);
  const [currentPackingList, setCurrentPackingList] = useState<number>(-1);
  const [profilePicture, setProfilePicture] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
        setEmail(data.user.email);
        setCurrentUserId(data.user.user_id);

        console.log("USER ID !!!", data.user.user_id);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  });

  const handleOpenEditModal = () => {
    setEditModalOpen(true);
    console.log("Edit modal opened");
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  useEffect(() => {
    fetchPackingLists();
  }, [planId]); // Dependency on planId to refetch when it changes

  const fetchPackingLists = async () => {
    try {
      console.log("Fetching packing lists for plan ID:", planId);
      const response = await axios.get(`/packing-lists/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      const lists = response.data;
      console.log("DEBUG PACKLIST: Packing lists:", lists);
      setPackingLists(response.data);
    } catch (error) {
      console.error("Failed to fetch packing lists:", error);
    }
  };

  const resetPackList = async () => {
    try {
      console.log("Resetting packing lists for plan ID:", planId);

      const response = await axios.post(`/reset-packing-list/${planId}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      fetchPackingLists();
    } catch (error) {
      console.error("Failed to reset packing lists:", error);
    }
  };

  return (
    <div>
      {packingLists.length < 2 && (
        <button onClick={resetPackList}>RESET packing lists</button>
      )}
      {packingLists.map((list) => (
        <div className="list-pack-display" key={list.id}>
          <Typography variant="h3" color="primary">
            {list.name}
          </Typography>
          <hr style={{ color: "blue", backgroundColor: "blue" }} />
          {list.items && list.items.length > 0 ? (
            list.items.map((item) => (
              <div
                key={item.id}
                className="calendarItemTile"
                onClick={() => {
                  setCurrentPackingList(list.id);
                  console.log("Updated currentPackingList to:", list.id); // Debugging
                  handleOpenEditModal();
                  setCurrentItem(item);
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  {item.packed ? (
                    <CheckCircleIcon color="primary" fontSize="large" />
                  ) : (
                    <RadioButtonUncheckedIcon
                      color="primary"
                      fontSize="large"
                    />
                  )}
                  <Typography variant="h4" color="primary">
                    {item.item} x{item.quantity}
                  </Typography>
                  {!list.private && item.packed && (
                    <Avatar
                      className="profile-icon"
                      alt={item.packed_by.username}
                      src={profilePictures[item.packed_by.picture_index].path}
                      sx={{ width: 50, height: 50 }}
                      title={"Packed by " + item.packed_by.username}
                    />
                  )}
                </div>
              </div>
            ))
          ) : (
            <Typography variant="h4" color="primary">
              No items found for this packing list.
            </Typography>
          )}
          <button
            onClick={() => {
              setCurrentPackingList(list.id);
              handleOpenEditModal();
            }}
          >
            +
          </button>
          <EditModal
            open={isEditModalOpen}
            onClose={() => {
              handleCloseEditModal();
              setCurrentItem(null);
            }}
            refreshPackingLists={fetchPackingLists} // Function to refresh the lists after changes
            packingListId={currentPackingList}
            itemDetails={
              currentItem || {
                item: "",
                quantity: 1,
                packed: false,
                id: null,
                packed_by: currentUserId,
              }
            }
          />
        </div>
      ))}
    </div>
  );
};

export default PackingLists;
