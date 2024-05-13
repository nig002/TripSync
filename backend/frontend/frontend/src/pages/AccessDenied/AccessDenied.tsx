import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import { ThemeProvider } from "@mui/material/styles";
import { typographyTheme } from "../../themes/customTheme";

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

export default function AccessDeniedPage() {
  const backgroundImage = "https://source.unsplash.com/random/1920x1080?travel";

  return (
    <ThemeProvider theme={typographyTheme}>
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
        <h4>You must be logged in to access this page</h4>
      </Paper>
    </ThemeProvider>
  );
}
