import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { useUser } from "../../utils/user_context";
import SignIn from "../SignIn/SignIn";
import "./Header.css";
import { userService } from "../../utils/userService";
import { profilePictures } from "../../utils/constants";
import Button from "@mui/material/Button";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import WindowIcon from "@mui/icons-material/Window";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import Logout from "@mui/icons-material/Logout";
import { Navigate } from "react-router-dom";

import { useNavigate } from "react-router-dom";

const theme = createTheme({
  palette: {
    primary: {
      main: "#00458b",
    },
  },
});

const Header: React.FC = () => {
  const { submitLogout } = useAuthFunctions();
  const { isAuthenticated, setAuthenticated } = useUser();
  const [profilePicture, setProfilePicture] = useState(0);
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
        setUsername(data.user.username);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
  }, [isAuthenticated]);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <Box className="header-sticky" sx={{ display: "flex" }}>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          {isAuthenticated ? (
            <Link to="/">
              <img
                src="/static/tripsyncLogo.png"
                alt="TripSync"
                className="logo-authenticated"
                style={{
                  transition: "filter 0.2s ease-in-out",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.filter = "invert(1)")
                } // Invert the colors on hover
                onMouseOut={(e) => (e.currentTarget.style.filter = "")} // Reset the colors when the mouse is not hovering
              />
            </Link>
          ) : (
            <Link to="/">
              <img
                src="/static/tripsyncLogo.png"
                alt="TripSync"
                className="logo-non-authenticated"
                style={{
                  transition: "filter 0.2s ease-in-out",
                  cursor: "pointer",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.filter = "invert(1)")
                } // Invert the colors on hover
                onMouseOut={(e) => (e.currentTarget.style.filter = "")} // Reset the colors when the mouse is not hovering
              />
            </Link>
          )}
        </Grid>
        {isAuthenticated && (
          <Grid item>
            <ThemeProvider theme={theme}>
              <Link to="/">
                <Button
                  startIcon={<WindowIcon />}
                  variant="text"
                  color="primary"
                  sx={{
                    fontSize: "18px",
                    marginLeft: "-107px",
                    marginTop: "10px",
                  }}
                >
                  Trips
                </Button>
              </Link>
            </ThemeProvider>
          </Grid>
        )}
        <Grid item>
          <div className="right-menu">
            {isAuthenticated ? (
              <>
                {/*  */}
                <React.Fragment>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      textAlign: "center",
                    }}
                  >
                    <Tooltip title="Profile">
                      <IconButton
                        onClick={handleClick}
                        size="small"
                        sx={{ ml: 2 }}
                        aria-controls={open ? "account-menu" : undefined}
                        aria-haspopup="true"
                        aria-expanded={open ? "true" : undefined}
                      >
                        <Avatar
                          alt={username}
                          src={profilePictures[profilePicture].path}
                        />
                      </IconButton>
                    </Tooltip>
                  </Box>
                  <Menu
                    anchorEl={anchorEl}
                    id="account-menu"
                    open={open}
                    onClose={handleClose}
                    onClick={handleClose}
                    PaperProps={{
                      elevation: 0,
                      sx: {
                        borderRadius: "14px",
                        overflow: "visible",
                        filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                        mt: 1.5,
                        "& .MuiAvatar-root": {
                          width: 32,
                          height: 32,
                          ml: -0.5,
                          mr: 1,
                        },
                        "&::before": {
                          content: '""',
                          display: "block",
                          position: "absolute",
                          top: 0,
                          right: 14,
                          width: 10,
                          height: 10,
                          bgcolor: "background.paper",
                          transform: "translateY(-50%) rotate(45deg)",
                          zIndex: 0,
                        },
                      },
                    }}
                    transformOrigin={{ horizontal: "right", vertical: "top" }}
                    anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
                  >
                    <MenuItem onClick={() => navigate("/profile")}>
                      <Avatar
                        alt={username}
                        src={profilePictures[profilePicture].path}
                      />
                      {username}
                    </MenuItem>
                    <Divider />
                    <MenuItem
                      onClick={() => {
                        submitLogout(setAuthenticated);
                        navigate("/");
                      }}
                    >
                      <ListItemIcon>
                        <Logout fontSize="large" />
                      </ListItemIcon>
                      Log Out
                    </MenuItem>
                  </Menu>
                </React.Fragment>
              </>
            ) : (
              <>
                <SignIn />
              </>
            )}
          </div>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Header;
