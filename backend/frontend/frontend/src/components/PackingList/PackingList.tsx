import React, { useState, useEffect } from "react";
import axios from "axios";

interface PackingListItem {
  id: number;
  name: string;
  quantity: number;
  description?: string;
}

interface PackingList {
  id: number;
  title: string;
  items: PackingListItem[];
}

interface PackingListViewerProps {
  planId: number;
}

const PackingListViewer: React.FC<PackingListViewerProps> = ({ planId }) => {
  const [packingLists, setPackingLists] = useState<PackingList[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch packing lists and their items associated with the provided planId
  const fetchPackingListsAndItems = async () => {
    setIsLoading(true);
    try {
      const response = await axios.get(`/api/packingLists/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.status >= 200 && response.status < 300) {
        const lists = response.data;
        for (let list of lists) {
          const itemsResponse = await axios.get(
            `/api/packingLists/${list.id}/items`,
            {
              headers: {
                "Content-Type": "application/json",
              },
            }
          );
          if (itemsResponse.status >= 200 && itemsResponse.status < 300) {
            list.items = itemsResponse.data;
          }
        }
        setPackingLists(lists);
      } else {
        throw new Error("Failed to fetch packing lists");
      }
    } catch (error: any) {
      setError("Failed to load packing lists and items: " + error.message);
      console.error("Error fetching packing lists and items:", error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (planId) {
      fetchPackingListsAndItems();
    }
  }, [planId]);

  return (
    <div>
      <h2>Packing Lists:</h2>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        packingLists.map((list) => (
          <div
            key={list.id}
            style={{
              padding: "10px",
              border: "1px solid gray",
              marginBottom: "5px",
            }}
          >
            <h3>{list.title}</h3>
            <ul>
              {list.items.map((item) => (
                <li key={item.id}>
                  {item.name} - Quantity: {item.quantity}{" "}
                  {item.description && `(${item.description})`}
                </li>
              ))}
            </ul>
          </div>
        ))
      )}
    </div>
  );
};

export default PackingListViewer;
