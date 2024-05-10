// PackingList.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PackingList.css";
import AddPacklistItemModal from "../AddPacklistItemModal/AddPacklistItemModal";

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

const PackingLists: React.FC<{ planId: number }> = ({ planId }) => {
  const [packingLists, setPackingLists] = useState<PackingList[]>([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);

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
              <div key={item.id}>
                <h4>
                  {item.item} x{item.quantity}
                </h4>
              </div>
            ))
          ) : (
            <p>No items found for this packing list.</p>
          )}
          <button onClick={handleOpenEditModal}>+</button>
          <AddPacklistItemModal
            open={isEditModalOpen}
            onClose={handleCloseEditModal}
            packingListId={list.id} // Assuming you're editing items for this specific packing list
            refreshPackingLists={fetchPackingLists} // Function to refresh the lists after changes
          />
        </div>
      ))}
    </div>
  );
};

export default PackingLists;
