import { createTheme } from "@mui/material/styles";

const buttonTheme = createTheme({
  palette: {
    primary: {
      main: "#00458b", // Deep blue
      light: "#a8d4ff",
    },
    secondary: {
      main: "#deae68", // Gold
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // Rounded edges for buttons
        },
      },
    },
  },
});

export default buttonTheme;
