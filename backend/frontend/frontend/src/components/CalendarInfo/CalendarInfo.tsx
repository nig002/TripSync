import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CalendarInfo.css"; // Import the CSS file
import AddCalendarItemModal from "../../components/AddCalendarItemModal/AddCalendarItemModal";

interface CalendarDateItem {
  calendar_date: CalendarDate;
  id: number;
  title: string;
  description: string;
  time_from: string;
  time_to: string;
}

interface CalendarDate {
  id: number;
  date: string;
  title: string;
  description: string;
  items: CalendarDateItem[];
}

const CalendarInfo: React.FC<{ planId: number }> = ({ planId }) => {
  const [calendarDates, setCalendarDates] = useState<CalendarDate[]>([]);
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<CalendarDateItem | null>(null);

  const fetchCalendarItems = async () => {
    const currentSelectedDateId = selectedDate?.id; // Store the ID of the currently selected date
    console.log("Fetching calendar items for plan", planId);
    try {
      const response = await axios.get(`/api-calendar-items/${planId}/`, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status >= 200 && response.status < 300) {
        console.log("data:", response.data);
        setCalendarDates(response.data);

        // Find the previously selected date in the new data, if it exists
        const newSelectedDate = response.data.find(
          (date: CalendarDate) => date.id === currentSelectedDateId
        );

        if (newSelectedDate) {
          setSelectedDate(newSelectedDate);
        } else if (response.data.length > 0) {
          setSelectedDate(response.data[0]); // Fall back to the first item if the previous one isn't found
        } else {
          setSelectedDate(null); // Set to null if no data is available
        }
      } else {
        throw new Error("Failed to fetch calendar items");
      }
    } catch (error) {
      console.error("Error fetching calendar items:", error);
    }
  };

  const addCalendarItem = async () => {
    if (!selectedDate) {
      console.error("No date selected.");
      return; // Stop the function if no date is selected
    }
    console.log("Adding calendar item for day", selectedDate.id);
    try {
      const response = await axios.post(`/add-calendar-item/`, {
        title: "New event",
        description: "Description of new event",
        time_from: "08:00",
        time_to: "09:00",
        calendar_date: selectedDate.id,
      });

      if (response.status >= 200 && response.status < 300) {
        console.log("data:", response.data);
        await fetchCalendarItems();
      } else {
        throw new Error("Failed to add calendar item");
      }
    } catch (error) {
      console.error("Error adding calendar item:", error);
    }
  };

  // const deleteCalendarItem = async (itemId: number) => {
  //   console.log("Deleting calendar item", itemId);
  //   try {
  //     const response = await axios.delete(`/delete-calendar-item/${itemId}/`);

  //     if (response.status >= 200 && response.status < 300) {
  //       console.log("data:", response.data);
  //       fetchCalendarItems();
  //     } else {
  //       throw new Error("Failed to delete calendar item");
  //     }
  //   } catch (error) {
  //     console.error("Error deleting calendar item:", error);
  //   }
  // }

  useEffect(() => {
    fetchCalendarItems();
  }, [planId]);

  const handleOpenEditModal = () => {
    setEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setEditModalOpen(false);
  };

  const formatTime = (timeStr: string) => {
    return timeStr.substr(0, 5);
  };

  return (
    <div className="calendar-container">
      <div className="days-list">
        {calendarDates.map((calendarDate, index) => (
          <div
            key={index}
            onClick={() => setSelectedDate(calendarDate)}
            className={`day-item ${
              selectedDate?.id === calendarDate.id ? "day-item-selected" : ""
            }`}
          >
            <h4>{calendarDate.title}</h4>
            <h4>{calendarDate.date}</h4>
          </div>
        ))}
      </div>
      <div className="details-panel">
        {selectedDate && (
          <div>
            <h3>
              {selectedDate.title} - {selectedDate.date}
            </h3>
            <p>{selectedDate.description}</p>
            <div>
              {selectedDate.items.map((item) => (
                <div
                  key={item.id}
                  className="calendarItemTile"
                  onClick={() => {
                    handleOpenEditModal();
                    setCurrentItem(item);
                  }}
                >
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                  <p>
                    Time: {formatTime(item.time_from)} -{" "}
                    {formatTime(item.time_to)}
                  </p>
                </div>
              ))}
            </div>

            <button onClick={handleOpenEditModal}>+</button>
            <AddCalendarItemModal
              open={isEditModalOpen}
              onClose={() => {
                handleCloseEditModal();
                setCurrentItem(null);
              }}
              dateID={selectedDate?.id || -1}
              fetchCalendarItems={fetchCalendarItems}
              eventDetails={
                currentItem || {
                  title: "",
                  time_from: "",
                  time_to: "",
                  description: "",
                  id: null
                }
              }
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default CalendarInfo;
