import React, { useState, useEffect } from "react";
import {
  Box,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
  useMediaQuery,
} from "@mui/material";

export default function PropertyToggle({ value, onChange }) {
  const [selection, setSelection] = useState(value || "5 Years");

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Update selection ketika prop value berubah
  useEffect(() => {
    if (value) {
      setSelection(value);
    }
  }, [value]);

  const handleChange = (event, newSelection) => {
    if (newSelection !== null) {
      setSelection(newSelection);
      // Kirim nilai ke parent component
      if (onChange) {
        onChange(newSelection);
      }
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "19vh",
      }}
    >
      <ToggleButtonGroup
        value={selection}
        exclusive
        onChange={handleChange}
        sx={{
          backgroundColor:
            theme.palette.mode === "dark"
              ? theme.palette.grey[800]
              : theme.palette.grey[200],
          borderRadius: "50px",
          padding: isMobile ? "2px" : "4px",
          transition: "all .3s ease",

          "& .MuiToggleButtonGroup-grouped": {
            border: 0,
            borderRadius: "50px",
            padding: isMobile ? "8px 24px" : "12px 50px",
            fontSize: isMobile ? "13px" : "15px",
            fontWeight: 500,
            textTransform: "none",
            transition: "all .25s ease",
            boxShadow: "none",

            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow:
                theme.palette.mode === "dark"
                  ? "0px 4px 10px rgba(255,255,255,0.07)"
                  : "0px 4px 12px rgba(0,0,0,0.12)",
            },

            "&.Mui-selected": {
              backgroundColor: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              transform: "scale(1.03)",
              boxShadow:
                theme.palette.mode === "dark"
                  ? "0px 4px 12px rgba(255,255,255,0.12)"
                  : "0px 4px 14px rgba(0,0,0,0.18)",
              "&:hover": {
                backgroundColor: theme.palette.primary.dark,
                transform: "scale(1.06)",
              },
            },
          },
        }}
      >
        <ToggleButton value="5 Years">5 Years</ToggleButton>
        <ToggleButton value="Anual">Anual</ToggleButton>
        <ToggleButton value="Country">Country</ToggleButton>
        <ToggleButton value="Perediction">Perediction</ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
