import React, { useState, useEffect } from "react";
import axios from "axios";

interface PackingListItem {
  id: number;
  name: string;
  quantity: number;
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
  const [selectedPackingList, setSelectedPackingList] =
    useState<PackingList | null>(null);
  const [isLoading, setIsLoading] = useState(false); // State to handle loading status
  const [error, setError] = useState<string | null>(null); // State to handle error message

  // Fetch packing lists associated with the provided planId
  const fetchPackingLists = async () => {
    setIsLoading(true); // Set loading to true when fetch starts
    try {
      const response = await axios.get(`/api/packingLists/${planId}`, {
        headers: {
          "Content-Type": "application/json",
        },
      });
      setIsLoading(false); // Set loading to false when fetch completes
      if (response.status >= 200 && response.status < 300) {
        setPackingLists(response.data);
      } else {
        throw new Error("Failed to fetch packing lists");
      }
    } catch (error: any) {
      setIsLoading(false); // Ensure loading is set to false on error
      setError("Failed to load packing lists: " + error.message); // Set error message
      console.error("Error fetching packing lists:", error);
    }
  };

  useEffect(() => {
    if (planId) {
      fetchPackingLists(); // Removed the argument since it's no longer necessary
    }
  }, [planId]); // useEffect dependency on planId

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
            onClick={() => setSelectedPackingList(list)}
            style={{
              cursor: "pointer",
              padding: "10px",
              border: "1px solid gray",
              marginBottom: "5px",
            }}
          >
            <h3>{list.title}</h3>
          </div>
        ))
      )}
      {selectedPackingList && (
        <div>
          <h3>Selected Packing List: {selectedPackingList.title}</h3>
          <ul>
            {selectedPackingList.items.map((item) => (
              <li key={item.id}>
                {item.name} - Quantity: {item.quantity}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PackingListViewer;
