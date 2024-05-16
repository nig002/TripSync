import { useEffect, useState } from "react";
import dayjs, { Dayjs } from "dayjs";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import FormHelperText from "@mui/material/FormHelperText";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useAuthFunctions } from "../../utils/authentication_utils";
import AccessDeniedPage from "../AccessDenied/AccessDenied";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import { createTheme, ThemeProvider } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      // main: "#00458b",
      main: "#deae68",
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          color: "#ffffff",
        },
      },
    },
  },
});

const style = {
  transform: "translate(-50%, -50%)",
  bgcolor: "#ffffff",
  color: "#00458b",
  borderRadius: 5,
  p: 4,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  width: "100%",
  maxWidth: "600px",
};

export default function CreateTripPage() {
  const { isAuthenticated } = useAuthFunctions();

  const [userId, setUserId] = useState<string | null>(null);
  const [tripName, setTripName] = useState("");
  const [startDate, setStartDate] = useState<Dayjs | null>(null);
  const [endDate, setEndDate] = useState<Dayjs | null>(null);

  const navigate = useNavigate();

  const backgroundImage = "https://source.unsplash.com/random/1920x1080?travel";

  useEffect(() => {
    fetchUserId();
  }, []);

  const fetchUserId = async () => {
    try {
      const response = await axios.get("/user");
      if (response.status === 200) {
        setUserId(response.data.user.user_id);
      }
    } catch (error) {
      console.error("Error fetching user ID:", error);
    }
  };

  const handleCreateTrip = async (event: React.FormEvent) => {
    event.preventDefault();

    if (startDate && endDate && startDate.isAfter(endDate)) {
      console.error("Start date must be less than end date");
      return;
    }

    try {
      const response = await axios.post("/plan/", {
        owner: userId,
        name: tripName,
        date_from: startDate?.format("YYYY-MM-DD"),
        date_to: endDate?.format("YYYY-MM-DD"),
      });

      if (response.status === 201) {
        localStorage.setItem("plan_id", response.data.id.toString());

        navigate("/trip");
      }
    } catch (error) {
      console.error("Error creating plan:", error);
    }
  };

  if (isAuthenticated) {
    return (
      <>
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(5px)",
          }}
        />
        <Paper elevation={24} square={false} sx={style}>
          <h1>Plan a New Trip</h1>
          <p>Fill out the fields below to start planning a new trip.</p>
          <Box
            component="form"
            onSubmit={handleCreateTrip}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
              width: "70%",
            }}
          >
            <TextField
              type="text"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              label="Trip Name"
              placeholder="Trip Name"
              required
              fullWidth
              FormHelperTextProps={{
                component: "div",
              }}
              helperText={
                <FormHelperText>
                  Please enter a name for your trip.
                </FormHelperText>
              }
            />
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <Box sx={{ display: "flex", gap: 1 }}>
                <DatePicker
                  label="Start Date"
                  format="DD.MM.YYYY"
                  value={startDate}
                  disablePast
                  maxDate={dayjs(endDate).subtract(1, "day")}
                  onChange={(date) => setStartDate(date)}
                  sx={{ width: "100%" }}
                  slotProps={{
                    textField: {
                      required: true,
                    },
                  }}
                />
                <DatePicker
                  label="End Date"
                  format="DD.MM.YYYY"
                  value={endDate}
                  disablePast
                  minDate={dayjs(startDate).add(1, "day")}
                  onChange={(date) => setEndDate(date)}
                  sx={{ width: "100%" }}
                  slotProps={{
                    textField: {
                      required: true,
                    },
                  }}
                />
              </Box>
            </LocalizationProvider>
            <ThemeProvider theme={theme}>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ marginTop: "0.4rem" }}
              >
                Create Trip
              </Button>
            </ThemeProvider>
          </Box>
        </Paper>
      </>
    );
  } else {
    return <AccessDeniedPage />;
  }
}
