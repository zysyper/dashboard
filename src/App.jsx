import { useState, useMemo, useEffect } from "react";
import Appbar from "./components/Appbar";
import { Box, Toolbar, CssBaseline, useMediaQuery } from "@mui/material";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import getDesignTokens from "./theme";
import { Outlet } from "react-router-dom";
import { DataContext } from "./context/DataContext";

function App() {
  //  Theme mode (dark / light)
  const [mode, setMode] = useState(() => localStorage.mode || "dark");
  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  const [records, setRecords] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8080/api/records?all=true")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal memuat data API");
        return res.json();
      })
      .then((json) => {
        setRecords(json.content || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const isMediumRange = useMediaQuery(
    "(min-width:800px) and (max-width:850px)"
  );
  const drawerWidth = isMediumRange ? 130 : 230;

  //  Save mode preference
  useEffect(() => {
    localStorage.setItem("mode", mode);
  }, [mode]);

  //  Drawer animation handlers

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <DataContext.Provider value={{ records, loading, error }}>
        <Box sx={{ display: "flex" }}>
          {/* Appbar */}
          <Appbar mode={mode} setMode={setMode} />
          {/*  Main Content */}
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              p: 2,
              overflowX: "hidden",
              width: { md: `calc(100% - ${drawerWidth}px)` },
              maxWidth: 1800,
              margin: "auto",
            }}
          >
            <Toolbar />
            <Outlet />
          </Box>
        </Box>
      </DataContext.Provider>
    </ThemeProvider>
  );
}

export default App;
