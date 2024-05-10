import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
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
  const { username } = useAuthFunctions();

  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);

  const [profilePicture, setProfilePicture] = useState(0);

  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    }

    const fetchUserData = async () => {
      try {
        const data = await userService.getUserData();
        setProfilePicture(data.user.picture_index);
      } catch (error) {
        // Handle error
      }
    };

    fetchUserData();
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isAuthenticated]);

  const toggleProfileMenu = () => {
    setProfileMenuOpen(!isProfileMenuOpen);
  };

  return (
    <Box className="header-sticky" sx={{ display: "flex", p: 1}}>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          {isAuthenticated ? (
            <Link to="/">
              <img
                src="/static/tripsyncLogo.png"
                alt="TripSync"
                className="logo-authenticated"
                style={{
                  transition: 'filter 0.2s ease-in-out',
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => e.currentTarget.style.filter = 'invert(1)'} // Invert the colors on hover
                onMouseOut={(e) => e.currentTarget.style.filter = ''} // Reset the colors when the mouse is not hovering
              />
            </Link>
          ) : (
            <Link to="/">
              <img
                src="/static/tripsyncLogo.png"
                alt="TripSync"
                className="logo-non-authenticated"
                style={{
                  transition: 'filter 0.2s ease-in-out',
                  cursor: 'pointer',
                }}
                onMouseOver={(e) => e.currentTarget.style.filter = 'invert(1)'} // Invert the colors on hover
                onMouseOut={(e) => e.currentTarget.style.filter = ''} // Reset the colors when the mouse is not hovering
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
                  sx={{ fontSize: "18px", marginLeft: "-117px" }}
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
                <div className="profile-menu-container" ref={profileMenuRef}>
                  <IconButton
                    onClick={toggleProfileMenu}
                    className="profile-icon"
                  >
                    <Avatar
                      alt={username}
                      src={profilePictures[profilePicture].path}
                    />
                  </IconButton>
                  {isProfileMenuOpen && (
                    <div className="profile-menu" onClick={toggleProfileMenu}>
                      <Link to="/profile">
                        <button>
                          <AccountBoxIcon className="profile-menu-icon" />
                          Your profile
                        </button>
                      </Link>
                      <Link to="/settings">
                        <button>
                          <SettingsIcon className="profile-menu-icon" />{" "}
                          Settings
                        </button>
                      </Link>
                      <Link to="/">
                        <button onClick={() => submitLogout(setAuthenticated)}>
                          <LogoutIcon className="profile-menu-icon" /> Log Out
                        </button>
                      </Link>
                    </div>
                  )}
                </div>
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
