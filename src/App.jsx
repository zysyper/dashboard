import { useState, useMemo, useEffect } from "react";
import Appbar from "./components/Appbar";
import DrawerComp from "./components/Drawer";
import { Box, Toolbar, CssBaseline, useMediaQuery } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import getDesignTokens from "./theme";
import { Outlet } from "react-router-dom";

function App() {
  //  Theme mode (dark / light)
  const [mode, setMode] = useState(() => localStorage.mode || "dark");
  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  //  Media query: من 900 إلى 1000
  const isMediumRange = useMediaQuery("(min-width:900px) and (max-width:950px)");

  //  Drawer width حسب الحالة
  const drawerWidth = isMediumRange ? 180 : 280;

  //  Drawer state for mobile
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  //  Save mode preference
  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);

  //  Drawer animation handlers
  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex" }}>
        {/*  Appbar */}
        <Appbar
          drawerWidth={drawerWidth}
          handleDrawerToggle={handleDrawerToggle}
          mode={mode}
          setMode={setMode}
        />

        {/*  Sidebar Drawer */}
        <DrawerComp
          drawerWidth={drawerWidth}
          mobileOpen={mobileOpen}
          handleDrawerTransitionEnd={handleDrawerTransitionEnd}
          handleDrawerClose={handleDrawerClose}
        />

        {/*  Main Content */}
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 2,
            overflowX: "hidden",
            width: { md: `calc(100% - ${drawerWidth}px)` },
            maxWidth:1800,
            margin:'auto'
          }}
        >
          <Toolbar />
          <Outlet />
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
