import React, { useEffect, useState } from "react";
import { CalendarDate } from "../../utils/constants";
import axios from "axios";
import { Box } from "@mui/material";
import { Typography } from "@mui/material";

interface TripMenuProps {
  planId: number;
  selectedDate: CalendarDate | null;
  setSelectedDate: React.Dispatch<React.SetStateAction<CalendarDate | null>>;
}

const TripMenu: React.FC<TripMenuProps> = ({
  planId,
  selectedDate,
  setSelectedDate,
}) => {
  const [calendarDates, setCalendarDates] = useState<CalendarDate[]>([]);
  const [showResetOption, setShowResetOption] = useState(false);

  if (!planId) {
    return <p>Error: No plan ID provided.</p>;
  }

  const resetCalendar = async () => {
    try {
      const response = await axios.post(
        `/reset-calendar/${planId}/`,
        {},
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status >= 200 && response.status < 300) {
        fetchCalendarItems();
      } else {
        throw new Error("Failed to reset calendar items");
      }
    } catch (error) {
      console.error("Error resetting calendar items:", error);
    }
  };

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

  return (
    <Box>
    {calendarDates.length > 0
      ? calendarDates.map((calendarDate, index) => (
          <div
            key={index}
            onClick={() => setSelectedDate(calendarDate)}
            className={`day-item ${
              selectedDate?.id === calendarDate.id ? "day-item-selected" : ""
            }`}
          >
              <Typography variant="h6" color="text.primary">{calendarDate.title}</Typography>
              <Typography variant="h6" color="text.primary">{calendarDate.date}</Typography>
          </div>
        ))
      : showResetOption && (
          <div>
            <Typography variant="h6" color="text.primary">
              No calendar not found in our database for this trip. Do you want
              to reset your calendar?
            </Typography>
            <button onClick={resetCalendar}>Reset calendar</button>
          </div>
        )}
  </Box>
  );
};

export default TripMenu;
