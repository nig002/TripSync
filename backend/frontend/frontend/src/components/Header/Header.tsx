import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { submitLogout } from "../../pages/Signup/Signup";
import { useUser } from "../../utils/user_context";
import "./Header.css";

const Header: React.FC = () => {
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

  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitLogout(setAuthenticated);
      // Reload the page after logout
    } catch (error) {
      console.error("Logout error:", error);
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
                  <button onClick={handleLogout}>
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

/* Component under is taken from Material UI */

// import * as React from "react";
// import AppBar from "@mui/material/AppBar";
// import Box from "@mui/material/Box";
// import Toolbar from "@mui/material/Toolbar";
// import IconButton from "@mui/material/IconButton";
// import Typography from "@mui/material/Typography";
// import Menu from "@mui/material/Menu";
// import MenuIcon from "@mui/icons-material/Menu";
// import Container from "@mui/material/Container";
// import Avatar from "@mui/material/Avatar";
// import Button from "@mui/material/Button";
// import Tooltip from "@mui/material/Tooltip";
// import MenuItem from "@mui/material/MenuItem";
// import Badge from "@mui/material/Badge";
// import MailIcon from "@mui/icons-material/Mail";
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import "./Header.css";

// const pages = ["Home", "Trips", "Explore", "About", "Contact"];
// const settings = ["Profile", "Account", "Dashboard", "Logout"];

// function Header() {
//   const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(
//     null
//   );
//   const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(
//     null
//   );

//   const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
//     setAnchorElNav(event.currentTarget);
//   };
//   const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
//     setAnchorElUser(event.currentTarget);
//   };

//   const handleCloseNavMenu = () => {
//     setAnchorElNav(null);
//   };

//   const handleCloseUserMenu = () => {
//     setAnchorElUser(null);
//   };

//   const isMediumUp = window.matchMedia("(min-width: 900px)").matches;

//   return (
//     <AppBar position="static">
//       <Container maxWidth="xl">
//         <Toolbar disableGutters>
//           {/* <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} /> */}
//           <img
//             src="/static/react.svg"
//             alt="Logo"
//             className="customIcon"
//             style={{ display: isMediumUp ? "flex" : "none" }}
//           />
//           <Typography
//             variant="h6"
//             noWrap
//             component="a"
//             href="/"
//             sx={{
//               mr: 2,
//               display: { xs: "none", md: "flex" },
//               fontFamily: "monospace",
//               fontWeight: 700,
//               letterSpacing: ".3rem",
//               color: "inherit",
//               textDecoration: "none",
//             }}
//           >
//             TripSync
//           </Typography>

//           <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
//             <IconButton
//               size="large"
//               aria-label="account of current user"
//               aria-controls="menu-appbar"
//               aria-haspopup="true"
//               onClick={handleOpenNavMenu}
//               color="inherit"
//             >
//               <MenuIcon />
//             </IconButton>
//             <Menu
//               id="menu-appbar"
//               anchorEl={anchorElNav}
//               anchorOrigin={{
//                 vertical: "bottom",
//                 horizontal: "left",
//               }}
//               keepMounted
//               transformOrigin={{
//                 vertical: "top",
//                 horizontal: "left",
//               }}
//               open={Boolean(anchorElNav)}
//               onClose={handleCloseNavMenu}
//               sx={{
//                 display: { xs: "block", md: "none" },
//               }}
//             >
//               {pages.map((page) => (
//                 <MenuItem key={page} onClick={handleCloseNavMenu}>
//                   <Typography textAlign="center">{page}</Typography>
//                 </MenuItem>
//               ))}
//             </Menu>
//           </Box>
//           {/* <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} /> */}
//           <img
//             src="/static/react.svg"
//             alt="Logo"
//             className="customIcon"
//             style={{ display: isMediumUp ? "none" : "flex" }}
//           />
//           <Typography
//             variant="h5"
//             noWrap
//             component="a"
//             href="#app-bar-with-responsive-menu"
//             sx={{
//               mr: 2,
//               display: { xs: "flex", md: "none" },
//               flexGrow: 1,
//               fontFamily: "monospace",
//               fontWeight: 700,
//               letterSpacing: ".3rem",
//               color: "inherit",
//               textDecoration: "none",
//             }}
//           >
//             TripSync
//           </Typography>
//           <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
//             {pages.map((page) => (
//               <Button
//                 key={page}
//                 onClick={handleCloseNavMenu}
//                 sx={{ my: 2, color: "white", display: "block" }}
//                 href={`/${page.toLowerCase()}`}
//               >
//                 {page}
//               </Button>
//             ))}
//           </Box>

//           <Box sx={{ flexGrow: 0 }}>
//             <IconButton
//               size="large"
//               aria-label="show 4 new mails"
//               color="inherit"
//             >
//               <Badge badgeContent={4} color="error">
//                 <MailIcon />
//               </Badge>
//             </IconButton>
//             <IconButton
//               size="large"
//               aria-label="show 17 new notifications"
//               color="inherit"
//             >
//               <Badge badgeContent={17} color="error">
//                 <NotificationsIcon />
//               </Badge>
//             </IconButton>
//             <Tooltip title="Open settings">
//               <IconButton onClick={handleOpenUserMenu} sx={{ p: 1 }}>
//                 <Avatar
//                   alt="Jørgen Pettersen"
//                   src="/static/images/avatar/2.jpg"
//                 />
//               </IconButton>
//             </Tooltip>
//             <Menu
//               sx={{ mt: "45px" }}
//               id="menu-appbar"
//               anchorEl={anchorElUser}
//               anchorOrigin={{
//                 vertical: "top",
//                 horizontal: "right",
//               }}
//               keepMounted
//               transformOrigin={{
//                 vertical: "top",
//                 horizontal: "right",
//               }}
//               open={Boolean(anchorElUser)}
//               onClose={handleCloseUserMenu}
//             >
//               {settings.map((setting) => (
//                 <MenuItem key={setting} onClick={handleCloseUserMenu}>
//                   <Typography textAlign="center">{setting}</Typography>
//                 </MenuItem>
//               ))}
//             </Menu>
//           </Box>
//         </Toolbar>
//       </Container>
//     </AppBar>
//   );
// }
// export default Header;
