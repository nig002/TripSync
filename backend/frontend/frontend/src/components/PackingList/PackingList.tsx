// PackingList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PackingList.css";
import EditModal from "../AddPacklistItemModal/AddPacklistItemModal";
import { ProfilePicture, profilePictures } from "../../utils/constants";
import { Avatar } from "@mui/material";
import { userService } from "../../utils/userService";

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
  const [profilePicture, setProfilePicture] = useState(0);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [testUser, setTestUser] = useState<AppUser | null>(null);

  // set test user to see if it works
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserInfoById(2);
        setTestUser(data.user);
        console.log("DEBUG TEST USER DATA: Test user:", data);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
        setEmail(data.user.email);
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
      console.log("Packing lists:", lists);
      setPackingLists(response.data);
    } catch (error) {
      console.error("Failed to fetch packing lists:", error);
    }
  };

  return (
    <div>
      <h2>Packing Lists:</h2>
      {packingLists.map((list) => (
        <div className="list-pack-display" key={list.id}>
          <h3>{list.name}</h3>
          {list.items && list.items.length > 0 ? (
            list.items.map((item) => (
              <div
                key={item.id}
                className="calendarItemTile"
                onClick={() => {
                  handleOpenEditModal();
                  setCurrentItem(item);
                }}
              >
                {/* flex style for div */}

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <h4>
                    {item.item} x{item.quantity}
                  </h4>
                  <Avatar
                    className="profile-icon"
                    alt={username}
                    src={profilePictures[profilePicture].path}
                    sx={{ width: 50, height: 50 }}
                    title={username}
                  />
                </div>
              </div>
            ))
          ) : (
            <p>No items found for this packing list.</p>
          )}
          <button onClick={handleOpenEditModal}>+</button>
          <EditModal
            open={isEditModalOpen}
            onClose={() => {
              handleCloseEditModal();
              setCurrentItem(null);
            }}
            packingListId={list.id} // Assuming you're editing items for this specific packing list
            refreshPackingLists={fetchPackingLists} // Function to refresh the lists after changes
            itemDetails={
              currentItem || {
                item: "",
                quantity: 1,
                packed: false,
                packing_list: list.id,
                id: null,
              }
            }
          />
        </div>
      ))}
    </div>
  );
};

export default PackingLists;
