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
  { text: "Negara", icon: <GroupOutlinedIcon />, path: "/negara" },
  { text: "Pelabuhan", icon: <ContactsOutlinedIcon />, path: "/pelabuhan" },
];

// Chart-related navigation items
const chartItems = [
  { text: "Line Chart", icon: <ShowChartOutlinedIcon />, path: "/line" },
  { text: "Bar Chart", icon: <BarChartOutlinedIcon />, path: "/bar" },
  { text: "Pie Chart", icon: <PieChartOutlinedIcon />, path: "/pie" },
  { text: "Geography Chart", icon: <PublicOutlinedIcon />, path: "/geography" },
];

const ListItems = [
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
              sx={(theme) => ({
                color: theme.palette.mode === "light" ? "#1e88e5" : "inherit",
              })}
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
      <Divider />
      {renderList(mainItems)}
      <Divider />
      {renderList(chartItems)}
      <Divider />
      {renderList(ListItems)}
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
