import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CalendarInfo.css"; // Import the CSS file
import AddCalendarItemModal from "../../components/AddCalendarItemModal/AddCalendarItemModal";
import { CalendarDate, CalendarDateItem } from "../../utils/constants";
import { ThemeProvider, Typography } from "@mui/material";
import { typographyTheme } from "../../themes/customTheme";

interface CalendarInfoProps {
  planId: number;
  selectedDate: CalendarDate | null;
  setSelectedDate: React.Dispatch<React.SetStateAction<CalendarDate | null>>;
}

const CalendarInfo: React.FC<CalendarInfoProps> = ({
  planId,
  selectedDate,
  setSelectedDate,
}) => {
  const [calendarDates, setCalendarDates] = useState<CalendarDate[]>([]);
  const [isEditModalOpen, setEditModalOpen] = useState(false);
  const [currentItem, setCurrentItem] = useState<CalendarDateItem | null>(null);
  const [showResetOption, setShowResetOption] = useState(false);

  if (!planId) {
    return <Typography color="primary">Error: No plan ID provided.</Typography>; // Replace <p> with <Typography>
  }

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

  useEffect(() => {
    fetchCalendarItems();
  }, [planId]);

  useEffect(() => {
    if (calendarDates.length === 0 && !showResetOption) {
      const timer = setTimeout(() => {
        setShowResetOption(true);
      }, 500); // Delay of 500 milliseconds

      return () => clearTimeout(timer); // Cleanup the timer
    }

    // Reset the visibility when calendarDates changes and is not empty
    if (calendarDates.length > 0) {
      setShowResetOption(false);
    }
  }, [calendarDates]);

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
    <ThemeProvider theme={typographyTheme}>
      <div className="calendar-container">
        <div className="details-panel">
          {selectedDate && (
            <div>
              <Typography variant="h4" color="primary">
                {selectedDate.title} - {selectedDate.date}
              </Typography>
              <Typography color="primary">
                {selectedDate.description}
              </Typography>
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
                    <Typography variant="h4" color="primary">
                      {item.title}
                    </Typography>
                    <Typography color="primary">{item.description}</Typography>
                    <Typography color="primary">
                      Time: {formatTime(item.time_from)} -{" "}
                      {formatTime(item.time_to)}
                    </Typography>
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
                    id: null,
                  }
                }
              />
            </div>
          )}
        </div>
      </div>
    </ThemeProvider>
  );
};

export default CalendarInfo;
