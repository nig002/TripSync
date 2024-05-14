import React, { useEffect, useState } from "react";
import CalendarInfo from "../../components/CalendarInfo/CalendarInfo";
import HomeIcon from "@mui/icons-material/Home";
import TripMenu from "../../components/TripMenu/TripMenu";
import { CalendarDate } from "../../utils/constants";
import { Button, Box, Grid, AppBar, Tab, Typography } from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import BudgetOverview from "../../components/BudgetOverview/BudgetOverview";
import { typographyTheme, tabTheme } from "../../themes/customTheme";
import { ThemeProvider } from "@mui/material/styles";
import ChecklistIcon from "@mui/icons-material/Checklist";
import PackingLists from "../../components/PackingList/PackingList";
import CalendarHome from "../../components/CalendarHome/CalendarHome";
import { useAuthFunctions } from "../../utils/authentication_utils";
import AccessDeniedPage from "../AccessDenied/AccessDenied";

const TripPage: React.FC = () => {
  const { isAuthenticated } = useAuthFunctions();
  const planId = Number(localStorage.getItem("plan_id"));
  const [selectedDate, setSelectedDate] = useState<CalendarDate | null>(null);
  const [tab, setTab] = useState("1");

  const handleChangeTab = (event: React.SyntheticEvent, newValue: string) => {
    setTab(newValue);
  };

  if (isAuthenticated) {
    return (
      <ThemeProvider theme={typographyTheme}>
        <Box
          sx={{
            backgroundColor: "#f8f9fa",
            height: "calc(100vh - 52.8px)",
            overflow: "hidden",
          }}
        >
          <Grid container sx={{ height: "100%" }}>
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
                borderTop: "1px solid",
                borderRadius: "0px 10px",
                borderColor: "divider",
                alignItems: "center",
                overflowY: "auto",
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
              <Button
                onClick={() => setSelectedDate(null)}
                sx={{
                  width: "100%",
                  height: "70px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: selectedDate ? "#ffffff" : "#00458b",
                  paddingBlock: "20px",
                  borderRadius: "0px",
                  top: 0,
                  position: "sticky",
                  zIndex: 999,
                  "&:hover": {
                    backgroundColor: "#00458b",
                  },
                }}
              >
                <Typography
                  variant="body1"
                  color="#deae68"
                  sx={{ fontWeight: "bold", paddingRight: "6px" }}
                >
                  <Box component="span" mr={1}>
                    <HomeIcon />
                  </Box>
                  HOME
                </Typography>
              </Button>

              <TripMenu
                planId={planId}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
              />
            </Grid>

            {/* Section for the trip Overview / Itinerary */}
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
                overflowY: "auto",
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
              {selectedDate ? (
                <CalendarInfo
                  planId={planId}
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                />
              ) : (
                <CalendarHome planId={planId} />
              )}
            </Grid>

            {/* Section for displaying Budget / Packing list */}
            <Grid
              item
              xs={12}
              sm={4.1}
              md={4.6}
              lg={4.6}
              sx={{
                display: "flex",
                flexDirection: "column",
                height: "100%",
                backgroundColor: "background.paper",
                borderLeft: "1px solid",
                borderTop: "1px solid",
                borderRadius: "10px 0px",
                borderColor: "divider",
                overflowY: "auto",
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
                  elevation={0}
                  sx={{
                    top: 0,
                    zIndex: 10,
                    backgroundColor: "white",
                    width: "100%",
                    borderBottom: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <ThemeProvider theme={tabTheme}>
                    <TabList
                      onChange={handleChangeTab}
                      textColor="primary"
                      variant="fullWidth"
                      aria-label="tabs"
                    >
                      <Tab
                        icon={<ChecklistIcon />}
                        label={
                          <span style={{ fontWeight: "bold" }}>
                            Packing List
                          </span>
                        }
                        value="2"
                      />
                      <Tab
                        icon={<AttachMoneyIcon />}
                        label={
                          <span style={{ fontWeight: "bold" }}>Budget</span>
                        }
                        value="1"
                      />
                    </TabList>
                  </ThemeProvider>
                </AppBar>
                <TabPanel value="1">
                  <BudgetOverview planId={planId} userId={4} />
                </TabPanel>
                <TabPanel value="2">
                  <PackingLists planId={planId}></PackingLists>
                </TabPanel>
              </TabContext>
            </Grid>
          </Grid>
        </Box>
      </ThemeProvider>
    );
  } else {
    return <AccessDeniedPage />;
  }
};

export default TripPage;
