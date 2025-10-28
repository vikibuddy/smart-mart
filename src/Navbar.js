import React, { useContext, useState } from "react";
import { 
  AppBar, 
  Toolbar, 
  Typography, 
  IconButton, 
  Badge, 
  Drawer, 
  Button,
  Avatar,
  Menu,
  MenuItem,
  Box 
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import LoginIcon from "@mui/icons-material/Login";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import CartDrawer from "./CartDrawer";
import { CartContext } from "./CartContext";


function Navbar() {
  const { cart } = useContext(CartContext);
  const [cartOpen, setCartOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  
  // Placeholder user state - replace with actual auth context
  const [user, setUser] = useState(null); // null means not logged in
  // const [user, setUser] = useState({ name: "John Doe", email: "john@example.com" }); // logged in example

  // Function to redirect to login page
  const handleLogin = () => {
    window.location.href = "/login"; // Direct redirect
    // OR if using React Router:
    // navigate("/login"); // requires useNavigate hook
    // OR
    // history.push("/login"); // if using older React Router
  };

  // Placeholder function for logout
  const handleLogout = () => {
    console.log("Placeholder: User logout process");
    setUser(null);
    handleCloseUserMenu();
    // This would typically clear auth tokens and redirect
  };

  // Placeholder function for profile
  const handleProfile = () => {
    console.log("Placeholder: Navigate to user profile");
    handleCloseUserMenu();
    // This would typically navigate to user profile page
  };

  const handleOpenUserMenu = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null);
  };

  return (
    <>
      <AppBar position="static" sx={{ background: "linear-gradient(90deg, #0f7514f3,#0f7514f3 )" }}>
        <Toolbar>
          <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
            Super Mart
          </Typography>
          
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {/* Cart Icon */}
            <IconButton color="inherit" onClick={() => setCartOpen(true)}>
              <Badge badgeContent={cart.length} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            {/* Login/User Section */}
            {!user ? (
              // Show login button when user is not logged in
              <Button
                color="inherit"
                startIcon={<LoginIcon />}
                onClick={handleLogin}
                sx={{
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                Login
              </Button>
            ) : (
              // Show user avatar and menu when logged in
              <>
                <IconButton
                  color="inherit"
                  onClick={handleOpenUserMenu}
                  sx={{ padding: 1 }}
                >
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      fontSize: "14px",
                    }}
                  >
                    {user.name ? user.name.charAt(0).toUpperCase() : <AccountCircleIcon />}
                  </Avatar>
                </IconButton>

                <Menu
                  anchorEl={userMenuAnchor}
                  open={Boolean(userMenuAnchor)}
                  onClose={handleCloseUserMenu}
                  anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "right",
                  }}
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  sx={{
                    mt: 1,
                    "& .MuiPaper-root": {
                      minWidth: 180,
                    },
                  }}
                >
                  <MenuItem onClick={handleProfile}>
                    <PersonIcon sx={{ mr: 1, fontSize: 20 }} />
                    Profile
                  </MenuItem>
                  <MenuItem onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: 1, fontSize: 20 }} />
                    Logout
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <CartDrawer closeDrawer={() => setCartOpen(false)} />
      </Drawer>
    </>
  );
}

export default Navbar;