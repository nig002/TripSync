import { useState } from "react";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import ModalClose from "@mui/joy/ModalClose";
import Fade from "@mui/material/Fade";
import Typography from "@mui/material/Typography";
import { useAuthFunctions } from "../../utils/authentication_utils";
import "./SignIn.css";

const style = {
  position: "absolute" as "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "#ffffff",
  color: "#00458b",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
};

export default function SignIn() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);

  const handleOpenLogin = () => {
    setLoginOpen(true);
    setRegistrationOpen(false);
  };
  const handleCloseLogin = () => setLoginOpen(false);

  const handleOpenRegistration = () => {
    setRegistrationOpen(true);
    setLoginOpen(false);
  };
  const handleCloseRegistration = () => setRegistrationOpen(false);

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

  return (
    <>
      <div>
        <button className="header-button header-login-button" onClick={handleOpenLogin}>
          Log in
        </button>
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
          // sx={{
          //   display: "flex",
          //   justifyContent: "center",
          //   alignItems: "center",
          // }}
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
              <form onSubmit={submitLogin} className="modal-form">
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
                <button type="submit">Log in</button>
              </form>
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
        <button className="header-button header-signup-button" onClick={handleOpenRegistration}>
          Sign up
        </button>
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
          // sx={{
          //   display: "flex",
          //   justifyContent: "center",
          //   alignItems: "center",
          // }}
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
              <form className="modal-form" onSubmit={submitRegistration}>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  required
                />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  required
                />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  required
                />
                <button type="submit">Sign up</button>
              </form>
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
