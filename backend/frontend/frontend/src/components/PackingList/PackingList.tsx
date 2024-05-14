import React, { useEffect, useState } from "react";
import Filter1Icon from "@mui/icons-material/Filter1";
import CheckIcon from "@mui/icons-material/Check";
import AddIcon from "@mui/icons-material/Add";
import ListAltIcon from "@mui/icons-material/ListAlt";
import BackpackIcon from "@mui/icons-material/Backpack";
import axios from "axios";
import EditModal from "../AddPacklistItemModal/AddPacklistItemModal";
import { profilePictures } from "../../utils/constants";
import { userService } from "../../utils/userService";
import {
  Avatar,
  Box,
  Divider,
  Button,
  IconButton,
  Card,
  CardContent,
  List,
  ListItem,
  Typography,
  useTheme,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import RadioButtonUncheckedIcon from "@mui/icons-material/RadioButtonUnchecked";

interface PackingList {
  id: number;
  name: string;
  private: boolean;
  items: PackingListItem[];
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
  const [currentUserId, setCurrentUserId] = useState<number | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
        setEmail(data.user.email);
        setCurrentUserId(data.user.user_id);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  }, []);

  const handleOpenEditModal = () => {
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  useEffect(() => {
    fetchPackingLists();
  }, [planId]);

  const fetchPackingLists = async () => {
    try {
      const response = await axios.get(`/packing-lists/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setPackingLists(response.data);
    } catch (error) {
      console.error("Failed to fetch packing lists:", error);
    }
  };

  const resetPackList = async () => {
    try {
      await axios.post(`/reset-packing-list/${planId}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      fetchPackingLists();
    } catch (error) {
      console.error("Failed to reset packing lists:", error);
    }
  };

  const theme = useTheme();

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        p: 2,
        backgroundColor: theme.palette.background.default,
        minHeight: "100vh",
      }}
    >
      {packingLists.length < 2 && (
        <Button
          variant="contained"
          color="primary"
          onClick={resetPackList}
          sx={{ mb: 3 }}
        >
          RESET packing lists
        </Button>
      )}
      <Box sx={{ width: "100%", maxWidth: 800 }}>
        {packingLists.map((list) => (
          <Card
            key={list.id}
            sx={{
              mb: 2,
              width: "100%",
              backgroundColor: "#f5f5f5",
              borderLeft: `6px solid ${list.private ? "#00485b" : "#deae68"}`,
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  mb: 2,
                  color: "#00485b",
                }}
              >
                {list.private ? (
                  <BackpackIcon sx={{ mr: 1 }} />
                ) : (
                  <ListAltIcon color="secondary" sx={{ mr: 1 }} />
                )}
                {list.name}
              </Typography>
              <Divider sx={{ backgroundColor: "grey", mb: 2 }} />
              <List>
                {list.items && list.items.length > 0 ? (
                  list.items
                    .sort((b, a) => Number(a.packed) - Number(b.packed))
                    .map((item) => (
                      <ListItem
                        key={item.id}
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          mb: 1,
                          padding: "8px 12px",
                          backgroundColor: "white",
                          borderRadius: "5px",
                          "&:hover": {
                            backgroundColor: "#D3D3D3",
                            borderColor: "#00485b",
                          },
                        }}
                        onClick={() => {
                          setCurrentPackingList(list.id);
                          handleOpenEditModal();
                          setCurrentItem(item);
                        }}
                      >
                        {item.packed ? (
                          <CheckIcon color="primary" />
                        ) : (
                          <RadioButtonUncheckedIcon color="primary" />
                        )}
                        <Typography
                          variant="body1"
                          sx={{
                            flexGrow: 1,
                            mx: 2,
                            wordBreak: "break-word",
                          }}
                        >
                          {item.item}
                        </Typography>
                        <Typography variant="body1" color="grey">
                          {item.quantity}x
                        </Typography>
                        {!list.private && item.packed && (
                          <Avatar
                            alt={item.packed_by.username}
                            src={
                              profilePictures[item.packed_by.picture_index].path
                            }
                            sx={{ width: 25, height: 25, marginLeft: "7px" }}
                            title={"Packed by " + item.packed_by.username}
                          />
                        )}
                      </ListItem>
                    ))
                ) : (
                  <Typography variant="h6" color="grey">
                    Empty.
                  </Typography>
                )}
              </List>
              <IconButton
                color="secondary"
                onClick={() => {
                  setCurrentPackingList(list.id);
                  handleOpenEditModal();
                }}
              >
                <AddIcon />
              </IconButton>
              <EditModal
                open={isEditModalOpen}
                onClose={() => {
                  handleCloseEditModal();
                  setCurrentItem(null);
                }}
                refreshPackingLists={fetchPackingLists}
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
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default PackingLists;
