import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { useAuthFunctions } from "../../utils/authentication_utils";
import { useUser } from "../../utils/user_context";
import "./Header.css";

const Header: React.FC = () => {
  const { submitLogout, } = useAuthFunctions();
  const { isAuthenticated, setAuthenticated } = useUser();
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
                <Badge badgeContent={5} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
              {isNotificationMenuOpen && (
                <div
                  className="notification-menu"
                  onClick={toggleNotificationMenu}
                >
                  <h1>Notifications</h1>
                  <p>Notification 1</p>
                  <p>Notification 2</p>
                  <p>Notification 3</p>
                  <p>Notification 4</p>
                  <p>Notification 5</p>
                </div>
              )}
            </div>
            <div className="profile-menu-container" ref={profileMenuRef}>
              <IconButton onClick={toggleProfileMenu} className="profile-icon">
                {/* Icon component or image */}
                <Avatar
                  alt="Jørgen Pettersen"
                  src="/static/images/avatar/2.jpg"
                />
              </IconButton>
              {isProfileMenuOpen && (
                <div className="profile-menu" onClick={toggleProfileMenu}>
                  <button onClick={() => submitLogout(setAuthenticated)}>
                    <Link to="/">Log Out</Link>
                  </button>
                  <button>
                    <Link to="/profile">Your profile</Link>
                  </button>
                  <button>
                    <Link to="/settings">Settings</Link>
                  </button>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <button>
              <Link to="/signup" className="login-button">
                Log in
              </Link>
            </button>
            <button>
              {/* <button onClick={handleLogin}>Log In</button> */}
              <Link to="/signup" className="signup-button">
                Sign up
              </Link>
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;

