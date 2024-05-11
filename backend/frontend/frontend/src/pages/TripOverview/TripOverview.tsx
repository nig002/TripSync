import React, { useState } from "react";
// import "./TripOverview.css";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";
import TripMenu from "../../components/TripMenu/TripMenu";
import { CalendarDate } from "../../utils/constants";
import { Grid, Box, AppBar, Tab, Typography } from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import LuggageIcon from "@mui/icons-material/Luggage";
import BudgetOverview from "../../components/BudgetOverview/BudgetOverview";

const TripPage: React.FC = () => {
  const planId = Number(localStorage.getItem("plan_id"));
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);

  const [tab, setTab] = useState("1");

  const handleChangeTab = (event: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  return (
    <Grid container sx={{ height: "calc(100vh - 53.5px)" }}>
      {/* Section for the Menu */}
      <Grid
        item
        xs={12}
        sm={1.9}
        md={1.4}
        lg={1.4}
        sx={{
          display: "flex",
          height: "100%",
          flexDirection: "column",
          backgroundColor: "background.paper",
          borderRight: "1px solid",
          borderColor: "divider",
          alignItems: "center",
          pt: 4,
          px: 0,
          gap: 4,
          overflowY: "auto",
          maxHeight: "100vh",
          "&::-webkit-scrollbar": {
            width: "0.4em",
          },
          "&::-webkit-scrollbar-track": {
            "-webkit-box-shadow": "inset 0 0 6px rgba(0,0,0,0.00)",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(0,0,0,.1)",
            outline: "1px solid slategrey",
          },
          "&:hover": {
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(0,0,0,.4)",
            },
          },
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
          height: "100%",
          flexDirection: "column",
          backgroundColor: "background.default",
          alignItems: "start",
          pt: 4,
          px: 18,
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
        sm={4.1}
        md={4.6}
        lg={4.6}
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "background.paper",
          borderLeft: "1px solid",
          borderColor: "divider",
          alignItems: "center",
          boxSizing: "border-box",
          overflowY: "auto",
          maxHeight: "100vh",
          "&::-webkit-scrollbar": {
            width: "0.4em",
          },
          "&::-webkit-scrollbar-track": {
            "-webkit-box-shadow": "inset 0 0 6px rgba(0,0,0,0.00)",
          },
          "&::-webkit-scrollbar-thumb": {
            backgroundColor: "rgba(0,0,0,.1)",
            outline: "1px solid slategrey",
          },
          "&:hover": {
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(0,0,0,.4)",
            },
          },
        }}
      >
        <TabContext value={tab}>
          <AppBar
            position="sticky"
            color="default"
            sx={{
              top: 0,
              zIndex: 1000,
              backgroundColor: "white",
              width: "100%",
            }}
          >
            <TabList
              onChange={handleChangeTab}
              indicatorColor="primary"
              textColor="primary"
              variant="fullWidth"
              aria-label="tabs"
            >
              <Tab icon={<AttachMoneyIcon />} label="Budget" value="1" />
              <Tab icon={<LuggageIcon />} label="Packing list" value="2" />
            </TabList>
          </AppBar>
          <TabPanel value="1">
            <BudgetOverview />
          </TabPanel>
          <TabPanel value="2">
            {/* Budget / Packing list components go here */}
            <Typography color="primary">Packing list</Typography>
          </TabPanel>
        </TabContext>
      </Grid>
    </Grid>
  );
};

export default TripPage;
