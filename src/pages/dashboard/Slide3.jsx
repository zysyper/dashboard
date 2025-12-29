import { useState, useMemo, useContext } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import Piechart from "../../components/pieChart";
import { DataContext } from "../../context/DataContext";

export default function Slide3() {
  const { records, loading } = useContext(DataContext);
  const [unitType, setUnitType] = useState("USD");
  const [selectedYear, setSelectedYear] = useState("all");

  // Dapatkan daftar tahun unik dari data
  const availableYears = useMemo(() => {
    if (!records || records.length === 0) return [];

    const years = records
      .map((record) => record.periode.substring(0, 4))
      .filter((year, index, self) => self.indexOf(year) === index)
      .sort((a, b) => b - a);

    return years;
  }, [records]);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 400,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      {/* Filter Section */}
      <Paper
        elevation={0}
        sx={{
          p: 2.5,
          mb: 3,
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
            <InputLabel>Satuan Unit</InputLabel>
            <Select
              value={unitType}
              label="Satuan Unit"
              onChange={(e) => setUnitType(e.target.value)}
            >
              <MenuItem value="KG">
                <Box>
                  <Typography variant="body2" fontWeight={500}>
                    Kilogram (KG)
                  </Typography>
                </Box>
              </MenuItem>
              <MenuItem value="USD">
                <Box>
                  <Typography variant="body2" fontWeight={500}>
                    US Dollar (USD)
                  </Typography>
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ flex: 1, minWidth: 180 }}>
            <InputLabel>Periode Tahun</InputLabel>
            <Select
              value={selectedYear}
              label="Periode Tahun"
              onChange={(e) => setSelectedYear(e.target.value)}
            >
              <MenuItem value="all">
                <Typography variant="body2" fontWeight={500}>
                  Semua Tahun
                </Typography>
              </MenuItem>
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
            sm: "1fr",
            md: "1fr",
            lg: "repeat(2, 1fr)",
          },
          gap: 3,
          gridAutoRows: "auto",
          width: "100%",
          maxWidth: "100%",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.paper",
            borderRadius: 2,
            boxShadow:
              "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
            transition: "box-shadow 0.3s ease-in-out",
            "&:hover": {
              boxShadow:
                "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            },
            width: "100%",
            maxWidth: "100%",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              height: {
                xs: 400,
                sm: 500,
                md: 600,
                lg: 700,
                xl: 950,
              },
              width: "100%",
              maxWidth: "100%",
              overflow: "hidden",
            }}
          >
            <Piechart
              unitType={unitType}
              jenisType="IMPORT"
              selectedYear={selectedYear}
            />
          </Box>
        </Box>

        <Box
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            bgcolor: "background.paper",
            borderRadius: 2,
            display: "flex",
            flexDirection: "column",
            boxShadow:
              "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
            transition: "box-shadow 0.3s ease-in-out",
            "&:hover": {
              boxShadow:
                "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
            },
            width: "100%",
            maxWidth: "100%",
            overflow: "hidden",
          }}
        >
          <Box
            sx={{
              height: {
                xs: 400,
                sm: 500,
                md: 600,
                lg: 700,
                xl: 950,
              },
              width: "100%",
              maxWidth: "100%",
              overflow: "hidden",
            }}
          >
            <Piechart
              unitType={unitType}
              jenisType="EXPORT"
              selectedYear={selectedYear}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
