import { useState } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import ModalClose from "@mui/joy/ModalClose";
import { useAuthFunctions } from "../../utils/authentication_utils";
import "./SignIn.css";
import Alert from '@mui/material/Alert';

import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00458b",
      // light: will be calculated from palette.primary.main,
      // dark: will be calculated from palette.primary.main,
      // contrastText: will be calculated to contrast with palette.primary.main
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
        },
      },
    },
  },
});

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#ffffff",
  color: "#00458b",
  borderRadius: 5,
  boxShadow: 24,
  p: 4,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export default function SignIn() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);

  const [loginError, setLoginError] = useState<string | null>(null);
  const [registrationError, setRegistrationError] = useState<string | null>(null);

  const handleOpenLogin = () => {
    setEmail("");
    setPassword("");
    setLoginError(null);
    setLoginOpen(true);
    setRegistrationOpen(false);
  };
  const handleCloseLogin = () => {
    setLoginOpen(false);
    setLoginError(null);
  };

  const handleOpenRegistration = () => {
    setEmail("");
    setUsername("");
    setPassword("");
    setRegistrationError(null);
    setRegistrationOpen(true);
    setLoginOpen(false);
  };
  const handleCloseRegistration = () => {
    setRegistrationOpen(false);
    setRegistrationError(null);
  };

  const {
    submitLogin,
    submitRegistration,
    email,
    username,
    password,
    setEmail,
    setUsername,
    setPassword,
  } = useAuthFunctions();

  const handleSubmitLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoginError(null); // Reset previous errors
    try {
      await submitLogin(event);
    } catch (error) {
      setLoginError("Incorrect email or password. Try again.");
    }
  };

  const handleSubmitRegistration = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setRegistrationError(null); // Reset previous errors
    try {
      await submitRegistration(event);
    } catch (error) {
      setRegistrationError("Failed to register. Try again.");
    }
  };

  return (
    <>
      <div>
        <ThemeProvider theme={theme}>
          <Box m={2}>
            <Button variant="text" onClick={handleOpenLogin}>
              Log in
            </Button>
          </Box>
        </ThemeProvider>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={loginOpen}
          onClose={handleCloseLogin}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={loginOpen}>
            <Box sx={style}>
              <ModalClose
                onClick={handleCloseLogin}
                variant="plain"
                sx={{ m: 1, background: "transparent" }}
              />
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="h2"
                marginBottom={2}
              >
                Log into TripSync
              </Typography>
              <Box
                component="form"
                onSubmit={handleSubmitLogin}
                className="modal-form"
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                <TextField
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Email"
                  placeholder="Email"
                  required
                  fullWidth
                />
                <TextField
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  label="Password"
                  placeholder="Password"
                  required
                  fullWidth
                />

                {loginError && <Alert severity="error">{loginError}</Alert>}

                <Button type="submit" variant="contained" color="primary">
                  Log in
                </Button>
              </Box>
              <p
                className="modal-signup-prompt"
                onClick={handleOpenRegistration}
              >
                Don't have an account yet? <strong>Sign up</strong>
              </p>
            </Box>
          </Fade>
        </Modal>
      </div>

      <div>
        <ThemeProvider theme={theme}>
          <Button variant="contained" onClick={handleOpenRegistration}>
            Sign up
          </Button>
        </ThemeProvider>
        <Modal
          aria-labelledby="transition-modal-title"
          aria-describedby="transition-modal-description"
          open={registrationOpen}
          onClose={handleCloseRegistration}
          closeAfterTransition
          slots={{ backdrop: Backdrop }}
          slotProps={{
            backdrop: {
              timeout: 500,
            },
          }}
        >
          <Fade in={registrationOpen}>
            <Box sx={style}>
              <ModalClose
                onClick={handleCloseRegistration}
                variant="plain"
                sx={{ m: 1, background: "transparent" }}
              />
              <Typography
                id="transition-modal-title"
                variant="h6"
                component="h2"
                marginBottom={2}
              >
                Sign up to TripSync
              </Typography>
              <Box
                component="form"
                className="modal-form"
                onSubmit={handleSubmitRegistration}
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                <TextField
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  label="Email"
                  placeholder="Email"
                  required
                  fullWidth
                />
                <TextField
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  label="Username"
                  placeholder="Username"
                  required
                  fullWidth
                />
                <TextField
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  label="Password"
                  placeholder="Password"
                  required
                  fullWidth
                  error={password.length < 8 && password.length > 0}
                  helperText={
                    password.length < 8 &&
                    password.length > 0 &&
                    "Minimum 8 characters required"
                  }
                />

                {registrationError && (
                  <Alert severity="error">{registrationError}</Alert>
                )}

                <Button type="submit" variant="contained" color="primary">
                  Sign up
                </Button>
              </Box>
              <p className="modal-signup-prompt" onClick={handleOpenLogin}>
                Already have an account? <strong>Sign in</strong>
              </p>
            </Box>
          </Fade>
        </Modal>
      </div>
    </>
  );
}
