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

const Header: React.FC = () => {
  const { submitLogout } = useAuthFunctions();
  const { isAuthenticated, setAuthenticated } = useUser();
  const { username } = useAuthFunctions();

  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isNotificationMenuOpen, setNotificationMenuOpen] = useState(false);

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
    if (isNotificationMenuOpen) {
      setNotificationMenuOpen(false);
    }
  };

  return (
    <header className="header">
      {isAuthenticated ? (
        <Link to="/profile" className="logo-container">
          <img
            src="/static/tripsyncLogo.png"
            alt="TripSync"
            className="logo-authenticated"
          />
        </Link>
      ) : (
        <Link to="/" className="logo-container">
          <img
            src="/static/tripsyncLogo.png"
            alt="TripSync"
            className="logo-non-authenticated"
          />
        </Link>
      )}
      <nav className="nav-bar">
        <Link to="/">HOME</Link>
        <Link to="/calendar">CALENDAR</Link>
        <Link to="/about">ABOUT</Link>
        <Link to="/contact">CONTACT</Link>
      </nav>
      <div className="right-menu">
        {isAuthenticated ? (
          <>
            <div className="profile-menu-container" ref={profileMenuRef}>
              <IconButton onClick={toggleProfileMenu} className="profile-icon">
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
                      <SettingsIcon className="profile-menu-icon" /> Settings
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
    </header>
  );
};

export default Header;
