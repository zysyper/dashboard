import { useState, useMemo, useContext } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import BarchartTahun from "../../components/barChartTahun";
import { DataContext } from "../../context/DataContext";
import React from "react";

export default function Slide2() {
  const { records } = useContext(DataContext);
  const [selectedYear, setSelectedYear] = useState("");

  // Dapatkan daftar tahun unik dari data
  const availableYears = useMemo(() => {
    if (!records || records.length === 0) return [];

    const years = records
      .map((record) => record.periode.substring(0, 4))
      .filter((year, index, self) => self.indexOf(year) === index)
      .sort((a, b) => b - a);

    return years;
  }, [records]);

  // Set default year ke tahun terbaru
  React.useEffect(() => {
    if (availableYears.length > 0 && !selectedYear) {
      setSelectedYear(availableYears[0]);
    }
  }, [availableYears, selectedYear]);

  return (
    <Box sx={{ mt: 2 }}>
      {/* Filter Section */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
          borderRadius: 2,
          boxShadow:
            "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          transition: "box-shadow 0.3s ease-in-out",
          "&:hover": {
            boxShadow:
              "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
          },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          alignItems={{ xs: "stretch", sm: "center" }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: "text.secondary",
              minWidth: "fit-content",
              display: { xs: "none", sm: "block" },
            }}
          >
            Filter Data:
          </Typography>

          <FormControl size="small" sx={{ flex: 1, minWidth: 180 }}>
            <InputLabel>Periode Tahun</InputLabel>
            <Select
              value={selectedYear}
              label="Periode Tahun"
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              {availableYears.map((year) => (
                <MenuItem key={year} value={year}>
                  <Typography variant="body2" fontWeight={500}>
                    Tahun {year}
                  </Typography>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>
      </Paper>

      {/* Charts Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, 1fr)",
          },
          gap: 3,
          gridAutoRows: "auto",
        }}
      >
        <Box
          sx={{
            p: 3,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow:
              "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
            transition: "box-shadow 0.3s ease-in-out",
            "&:hover": {
              boxShadow:
                "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            },
          }}
        >
          <Box sx={{ height: 950 }}>
            <BarchartTahun unitType="KG" selectedYear={selectedYear} />
          </Box>
        </Box>

        <Box
          sx={{
            p: 3,
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow:
              "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
            transition: "box-shadow 0.3s ease-in-out",
            "&:hover": {
              boxShadow:
                "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            },
          }}
        >
          <Box sx={{ height: 950 }}>
            <BarchartTahun unitType="USD" selectedYear={selectedYear} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
