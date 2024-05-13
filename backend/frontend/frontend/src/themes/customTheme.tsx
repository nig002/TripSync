import { createTheme } from "@mui/material/styles";

export const buttonTheme = createTheme({
  palette: {
    primary: {
      main: "#00458b", // Deep blue
      light: "#A9A9A9", // Light grey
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

export const typographyTheme  = createTheme({
  palette: {
    primary: {
      main: "#00458b", // Deep blue
      light: "#a8d4ff",
    },
    secondary: {
      main: "#deae68", // Gold
    },
  },
});

export const tabTheme = createTheme({
  components: {
    MuiTabs: {
      styleOverrides: {
        indicator: {
          backgroundColor: '#deae68',
          height: '4px',
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          transition: 'color 0.0s, background-color 0.3s',
          '&.Mui-selected': {
            color: '#deae68',
            backgroundColor: '#00458b',
            borderRadius: '4px 4px 0 0', 
          },
        },
      },
    },
  },
});

