import React, { useEffect, useState } from "react";
import { CalendarDate } from "../../utils/constants";
import axios from "axios";
import { Box } from "@mui/material";
import { Typography, Card } from "@mui/material";
import { typographyTheme } from "../../themes/customTheme";
import { ThemeProvider } from "@mui/material/styles";
import CalendarDateItem from "../../components/calendarDateItem/calendarDateItem";
import CalendarHome from "../../components/calendarDateItem/calendarDateItem";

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
    <ThemeProvider theme={typographyTheme}>
      <Box
        sx={{
          width: "100%",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "background.default",
          paddingBlock: "20px",
          top: 0,
          position: "sticky",
          zIndex: 1,
        }}
      >
        <Typography color="primary"> HOME </Typography>
      </Box>

      <Box>
        {calendarDates.length > 0
          ? calendarDates.map((calendarDate, index) => (
              <CalendarDateItem
                key={index}
                calendarDate={calendarDate}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            ))
          : showResetOption && (
              <div>
                <Typography variant="h6">
                  No calendar not found in our database for this trip. Do you
                  want to reset your calendar?
                </Typography>
                <button onClick={resetCalendar}>Reset calendar</button>
              </div>
            )}
      </Box>
    </ThemeProvider>
  );
};

export default TripMenu;
