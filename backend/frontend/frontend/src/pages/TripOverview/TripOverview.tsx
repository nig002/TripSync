import React, { useState } from "react";
import "./TripOverview.css";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";
import TripMenu from "../../components/TripMenu/TripMenu";
import { CalendarDate } from "../../utils/constants";
import { useParams } from "react-router-dom";
import { Grid, Box } from "@mui/material";

const Calendar: React.FC = () => {
  const planId = Number(localStorage.getItem("plan_id"));
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);

  return (
    <Grid container sx={{ height: "100vh" }}>
      {/* Section for the Menu */}
      <Grid
        item
        xs={12}
        sm={3}
        md={3}
        lg={2}
        sx={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "background.paper",
          borderRight: "1px solid",
          borderColor: "divider",
          alignItems: "start",
          pt: 4,
          px: 10,
          gap: 4,
        }}
      >
        <TripMenu
          planId={planId}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
      </Grid>

      {/* Section for the trip Overview / Initiary */}
      <Grid
        item
        xs={12}
        sm={6}
        md={6}
        lg={6}
        sx={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "background.default",
          alignItems: "start",
          pt: 4,
          px: 10,
          gap: 4,
        }}
      >
        <CalendarInfo
          planId={planId}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
        />
      </Grid>
      {/* Section for displaying Budget / Packing list */}

      <Grid
        item
        xs={12}
        sm={3}
        md={3}
        lg={4}
        sx={{
          display: "flex",
          flexDirection: "column",
          backgroundColor: "background.paper",
          borderLeft: "1px solid",
          borderColor: "divider",
          alignItems: "start",
          pt: 4,
          px: 10,
          gap: 4,
        }}
      >
        {/* Budget / Packing list components go here */}

      </Grid>
    </Grid>
  );
};

export default Calendar;
