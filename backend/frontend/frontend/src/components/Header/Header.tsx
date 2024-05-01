import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Badge from "@mui/material/Badge";
import IconButton from "@mui/material/IconButton";
import Avatar from "@mui/material/Avatar";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { useUser } from "../../utils/user_context";
import SignIn from "../SignIn/SignIn";
import "./Header.css";

const Header: React.FC = () => {
  const { submitLogout } = useAuthFunctions();
  const { isAuthenticated, setAuthenticated } = useUser();
  const { username } = useAuthFunctions();
  // const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  // const isMediumUp = window.matchMedia("(min-width: 900px)").matches;

  const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isNotificationMenuOpen, setNotificationMenuOpen] = useState(false);

  const profileMenuRef = useRef<HTMLDivElement>(null);
  const notificationMenuRef = useRef<HTMLDivElement>(null);

  // const handleMobileMenuToggle = () => {
  //   setMobileMenuOpen(!isMobileMenuOpen);
  // };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
      if (
        notificationMenuRef.current &&
        !notificationMenuRef.current.contains(event.target as Node)
      ) {
        setNotificationMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleProfileMenu = () => {
    setProfileMenuOpen(!isProfileMenuOpen);
    if (isNotificationMenuOpen) {
      setNotificationMenuOpen(false);
    }
  };

  const toggleNotificationMenu = () => {
    setNotificationMenuOpen(!isNotificationMenuOpen);
    if (isProfileMenuOpen) {
      setProfileMenuOpen(false);
    }
  };

  return (
    <header className="header">
      <Link to="/" className="logo-container">
        <img src="/static/react.svg" alt="TripSync" className="logo" />
        <h1 className="site-name">TripSync</h1>
      </Link>
      {/* <IconButton
        className="mobile-menu-button"
        onClick={handleMobileMenuToggle}
        size="large"
        aria-label="open navigation menu"
        style={{ display: isMediumUp ? "none" : "flex" }}
      >
        <MenuIcon />
      </IconButton> */}
      <nav className="nav-bar">
        <Link to="/">Home</Link>
        <Link to="/calendar">Calendar</Link>
        <Link to="/content">Content</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        {/* Add more navigation links as needed */}
      </nav>
      <div className="right-menu">
        {isAuthenticated ? (
          <>
            <div
              className="notification-menu-container"
              ref={notificationMenuRef}
            >
              <IconButton
                onClick={toggleNotificationMenu}
                className="notification-icon"
              >
                <Badge badgeContent={3} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              {isNotificationMenuOpen && (
                <div
                  className="notification-menu"
                  onClick={toggleNotificationMenu}
                >
                  <h1>Notifications</h1>
                  <div className="notification">
                    <h3>Limited offer!</h3>
                    <p>Buy TripSync Pro now and get 50% off!</p>
                  </div>
                  <div className="notification">
                    <h3>Reminder!</h3>
                    <p>There are only 10 days left before your trip to Gaza!</p>
                  </div>
                  <div className="notification">
                    <h3>Activity recomendations</h3>
                    <p>Check out our recomendations for your trip to Paris.</p>
                  </div>
                </div>
              )}
            </div>
            <div className="profile-menu-container" ref={profileMenuRef}>
              <IconButton onClick={toggleProfileMenu} className="profile-icon">
                {/* Icon component or image */}
                <Avatar
                  alt={username}
                  // src="/static/images/avatar/2.jpg"
                />
              </IconButton>
              {isProfileMenuOpen && (
                <div className="profile-menu" onClick={toggleProfileMenu}>
                  <button>
                    <Link to="/profile">
                      <AccountBoxIcon className="profile-menu-icon" /> Your
                      profile
                    </Link>
                  </button>
                  <button>
                    <Link to="/settings">
                      <SettingsIcon className="profile-menu-icon" /> Settings
                    </Link>
                  </button>
                  <button onClick={() => submitLogout(setAuthenticated)}>
                    <Link to="/">
                      <LogoutIcon className="profile-menu-icon" /> Log Out
                    </Link>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <SignIn />
            {/* <button>
              <Link to="/signup/" className="login-button">
                Log in
              </Link>
            </button>
            <button>
              <Link to="/signup/" className="signup-button">
                Sign up
              </Link>
            </button> */}
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
