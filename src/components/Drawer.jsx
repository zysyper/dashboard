import {
  Avatar,
  Box,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from "@mui/material";

// Outlined Icons
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import ShowChartOutlinedIcon from "@mui/icons-material/ShowChartOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlinedIcon from "@mui/icons-material/PieChartOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";


import { NavLink } from "react-router-dom";

// Main navigation items
const mainItems = [
  { text: "Dashboard", icon: <DashboardOutlinedIcon />, path: "/" },
  { text: "Team", icon: <GroupOutlinedIcon />, path: "/team" },
  { text: "Contacts", icon: <ContactsOutlinedIcon />, path: "/contacts" },
  { text: "Balances", icon: <AccountBalanceOutlinedIcon />, path: "/balances" },
  
];

// Secondary navigation items
const secondaryItems = [
  { text: "Calendar", icon: <CalendarMonthOutlinedIcon />, path: "/calendar" },
  { text: "FAQ", icon: <HelpOutlineOutlinedIcon />, path: "/faq" },
  { text: "Profile", icon: <PersonOutlinedIcon />, path: "/profile" },
];

// Chart-related navigation items
const chartItems = [
  { text: "Line Chart", icon: <ShowChartOutlinedIcon />, path: "/line" },
  { text: "Bar Chart", icon: <BarChartOutlinedIcon />, path: "/bar" },
  { text: "Pie Chart", icon: <PieChartOutlinedIcon />, path: "/pie" },
  { text: "Geography Chart", icon: <PublicOutlinedIcon />, path: "/geography" },
];

const DrawerComp = ({
  drawerWidth,
  mobileOpen,
  handleDrawerTransitionEnd,
  handleDrawerClose,
}) => {
  // Function to render navigation lists
  const renderList = (items) => (
    <List>
      {items.map(({ text, icon, path }) => (
        <ListItem key={text} disablePadding>
          <ListItemButton
            component={NavLink}
            onClick={handleDrawerClose}
            to={path}
            style={({ isActive }) => ({
              color: isActive ? "#1e88e5" : "inherit",
              backgroundColor: isActive
                ? "rgba(30, 136, 229, 0.1)"
                : "transparent",
              borderRight: isActive
                ? "4px solid #1e88e5"
                : "4px solid transparent",
            })}
          >
            <ListItemIcon
              sx={{
                color: ({ isActive }) =>
                  isActive ? "primary.main" : "inherit",
              }}
            >
              {icon}
            </ListItemIcon>
            <ListItemText primary={text} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );

  // Drawer content with profile section and navigation lists
  const drawer = (
    <div>
      <Toolbar />

      {/* Profile section with avatar, name, and job title */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          p: 2,
        }}
      >
        <Avatar
          src="/images/user-avatar.jpg"
          alt="User Avatar"
          sx={{ width: 80, height: 80, mb: 1 }}
        />
        <Typography variant="h6" noWrap>
          Mohammed Nasser
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Frontend Developer
        </Typography>
      </Box>

      <Divider />
      {renderList(mainItems)}
      <Divider />
      {renderList(secondaryItems)}
      <Divider />
      {renderList(chartItems)}
    </div>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { md: drawerWidth }, flexShrink: { sm: 0 } }}
      aria-label="sidebar navigation"
    >
      {/* Temporary Drawer for mobile screens */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onTransitionEnd={handleDrawerTransitionEnd}
        onClose={handleDrawerClose}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
        slotProps={{
          root: {
            keepMounted: true, // Better performance on mobile
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Permanent Drawer for desktop screens */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
        open
      >
        {drawer}
      </Drawer>
    </Box>
  );
};

export default DrawerComp;
