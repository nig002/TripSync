import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import React, { useEffect, useState } from "react";
import axios from "axios";
import EditIcon from "@mui/icons-material/Edit";
import AddCalendarItemModal from "../../components/AddCalendarItemModal/AddCalendarItemModal";
import { CalendarDate, CalendarDateItem } from "../../utils/constants";
import { typographyTheme } from "../../themes/customTheme";
import {
  ThemeProvider,
  Card,
  CardContent,
  Grid,
  Typography,
} from "@mui/material";
import Box from "@mui/material/Box";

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

  if (!planId) {
    return <Typography color="primary">Error: No plan ID provided.</Typography>;
  }

  const date = selectedDate ? new Date(selectedDate.date) : null;
  const formattedDate = date
    ? `${date.getDate()} ${date.toLocaleString("default", { month: "short" })}`
    : "";

  return (
    <ThemeProvider theme={typographyTheme}>
      <Grid container style={{ maxHeight: "100vh", overflowY: "auto" }}>
        <Grid item xs={12}>
          {selectedDate && (
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              width="100%"
            >
              <Box
                display="flex"
                alignItems="center"
                justifyContent="center"
                style={{ paddingBottom: "16px" }}
              >
                <Typography variant="h4" color="primary">
                  {selectedDate.title}
                </Typography>
                <Typography
                  variant="h4"
                  color="grey"
                  sx={{ marginLeft: "10px" }}
                >
                  {formattedDate}
                </Typography>
              </Box>

              <Typography color="primary" align="center" sx={{marginBottom:"20px"}}>
                Description of the trip goes here {selectedDate.description}
              </Typography>


              <IconButton
                color="secondary"
                onClick={handleOpenEditModal}
                sx={{ marginBottom: "40px", marginTop: "5px" }}
              >
                <AddIcon fontSize="large" />
              </IconButton>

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
            </Box> 
          )}
        </Grid>
      </Grid>
    </ThemeProvider>
  );
};

export default CalendarInfo;
