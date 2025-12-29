import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import { useTheme } from "@mui/material/styles";
import { DataContext } from "../context/DataContext";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTH_NUMBERS = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];

export default function BarchartTahun({ unitType = "KG", selectedYear }) {
  const theme = useTheme();
  const { records, loading, error } = React.useContext(DataContext);

  const [monthlyData, setMonthlyData] = React.useState({
    months: [],
    exportData: [],
    importData: [],
    prevDecExport: 0,
    prevDecImport: 0,
  });

  // Process monthly data for selected year
  React.useEffect(() => {
    if (!records || !selectedYear) return;

    const currentYear = selectedYear;
    const previousYear = String(parseInt(selectedYear) - 1);

    // Filter current year data
    const filteredRecords = records.filter((item) => {
      if (unitType === "KG" && item.satuan !== "KG") return false;
      if (unitType === "USD" && item.satuan !== "USD") return false;
      if (!item.periode) return false;
      const [year] = item.periode.split("-");
      return year === currentYear;
    });

    // Filter previous year December data for January comparison
    const prevYearDecData = records.filter((item) => {
      if (unitType === "KG" && item.satuan !== "KG") return false;
      if (unitType === "USD" && item.satuan !== "USD") return false;
      if (!item.periode) return false;
      return item.periode === `${previousYear}-12`;
    });

    // Initialize monthly data structure
    const monthlyMap = {};
    MONTH_NUMBERS.forEach((month) => {
      monthlyMap[month] = { export: 0, import: 0 };
    });

    // Aggregate current year data by month
    filteredRecords.forEach((item) => {
      const [, month] = item.periode.split("-");
      if (!monthlyMap[month]) return;

      const val = parseFloat(item.unit) || 0;
      if (item.jenis === "EXPORT") {
        monthlyMap[month].export += val;
      } else if (item.jenis === "IMPORT") {
        monthlyMap[month].import += val;
      }
    });

    // Calculate previous year December totals
    let prevDecExport = 0;
    let prevDecImport = 0;
    prevYearDecData.forEach((item) => {
      const val = parseFloat(item.unit) || 0;
      if (item.jenis === "EXPORT") {
        prevDecExport += val;
      } else if (item.jenis === "IMPORT") {
        prevDecImport += val;
      }
    });

    // Convert to arrays for chart
    const exportData = MONTH_NUMBERS.map((m) => monthlyMap[m].export);
    const importData = MONTH_NUMBERS.map((m) => monthlyMap[m].import);

    setMonthlyData({
      months: MONTHS,
      exportData,
      importData,
      prevDecExport,
      prevDecImport,
    });
  }, [records, selectedYear, unitType]);

  const calcPercent = (current, prev) => {
    if (!prev || prev === 0) return 0;
    return ((current - prev) / prev) * 100;
  };

  const calcBalance = (exp, imp) => exp - imp;

  const formatNumber = (num) => {
    if (unitType === "USD") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(Math.round(num));
    }
    return new Intl.NumberFormat("id-ID").format(Math.round(num));
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 280,
        }}
      >
        <CircularProgress size={32} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 1.5 }}>
        <Alert severity="error">Error: {error}</Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        p: 2,
        backgroundColor:
          theme.palette.mode === "dark"
            ? "rgba(255,255,255,0.02)"
            : "rgba(0,0,0,0.01)",
        borderRadius: 1.5,
        transition: "all 0.3s ease",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          gap: 2,
          flexWrap: "wrap",
        }}
      >
        <Chip
          label={`Volume ${unitType} - Tahun ${selectedYear}`}
          color="primary"
          size="small"
          sx={{ fontSize: "0.75rem", fontWeight: 600 }}
        />
      </Box>

      <BarChart
        height={270}
        xAxis={[
          {
            scaleType: "band",
            data: monthlyData.months,
            labelStyle: { fill: theme.palette.text.primary, fontSize: 11 },
          },
        ]}
        yAxis={[
          {
            labelStyle: { fill: theme.palette.text.primary, fontSize: 11 },
          },
        ]}
        series={[
          {
            label: "EXPORT",
            data: monthlyData.exportData,
            color: theme.palette.mode === "dark" ? "#4ade80" : "#16a34a",
          },
          {
            label: "IMPORT",
            data: monthlyData.importData,
            color: theme.palette.mode === "dark" ? "#60a5fa" : "#2563eb",
          },
        ]}
        margin={{ left: 0, right: 8, top: 16, bottom: 32 }}
        sx={{
          "& .MuiChartsLegend-series text": {
            fill: `${theme.palette.text.primary} !important`,
            fontSize: "11px !important",
          },
          "& .MuiChartsAxis-tickLabel": {
            fill: `${theme.palette.text.primary} !important`,
            fontSize: "11px !important",
          },
          "& .MuiChartsAxis-label": {
            fill: `${theme.palette.text.primary} !important`,
          },
        }}
      />

      <TableContainer
        component={Paper}
        sx={{
          mt: 2,
          borderRadius: 1.5,
          overflow: "hidden",
          boxShadow:
            theme.palette.mode === "dark"
              ? "0 3px 16px rgba(0,0,0,0.5)"
              : "0 2px 10px rgba(0,0,0,0.08)",
        }}
      >
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontSize: "0.75rem", py: 0.75 }}>
                Bulan
              </TableCell>
              <TableCell
                align="center"
                colSpan={2}
                sx={{ fontSize: "0.75rem", py: 0.75 }}
              >
                Volume
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.75rem", py: 0.75 }}>
                Balance
              </TableCell>
              <TableCell
                align="center"
                colSpan={2}
                sx={{ fontSize: "0.75rem", py: 0.75 }}
              >
                Growth
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ py: 0.5 }} />
              <TableCell align="center" sx={{ fontSize: "0.75rem", py: 0.5 }}>
                Export
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.75rem", py: 0.5 }}>
                Import
              </TableCell>
              <TableCell sx={{ py: 0.5 }} />
              <TableCell align="center" sx={{ fontSize: "0.75rem", py: 0.5 }}>
                Export
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.75rem", py: 0.5 }}>
                Import
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {monthlyData.months.map((month, idx) => {
              const bal = calcBalance(
                monthlyData.exportData[idx],
                monthlyData.importData[idx]
              );

              let expGrowth = null;
              let impGrowth = null;

              if (idx === 0) {
                // For January, compare with previous year December
                if (monthlyData.prevDecExport > 0) {
                  expGrowth = calcPercent(
                    monthlyData.exportData[idx],
                    monthlyData.prevDecExport
                  );
                }
                if (monthlyData.prevDecImport > 0) {
                  impGrowth = calcPercent(
                    monthlyData.importData[idx],
                    monthlyData.prevDecImport
                  );
                }
              } else {
                // For other months, compare with previous month
                expGrowth = calcPercent(
                  monthlyData.exportData[idx],
                  monthlyData.exportData[idx - 1]
                );
                impGrowth = calcPercent(
                  monthlyData.importData[idx],
                  monthlyData.importData[idx - 1]
                );
              }

              return (
                <TableRow key={month}>
                  <TableCell sx={{ fontSize: "0.75rem", py: 0.75 }}>
                    {month}
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontSize: "0.75rem", py: 0.75 }}
                  >
                    {formatNumber(monthlyData.exportData[idx])}
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontSize: "0.75rem", py: 0.75 }}
                  >
                    {formatNumber(monthlyData.importData[idx])}
                  </TableCell>

                  <TableCell align="center" sx={{ py: 0.75 }}>
                    <Chip
                      label={formatNumber(bal)}
                      size="small"
                      sx={{
                        backgroundColor: "transparent",
                        color: bal >= 0 ? "#16a34a" : "#dc2626",
                        fontWeight: "bold",
                        fontSize: "0.7rem",
                        height: "20px",
                      }}
                    />
                  </TableCell>

                  <TableCell align="center" sx={{ py: 0.75 }}>
                    {expGrowth !== null ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 0.5,
                        }}
                      >
                        {expGrowth >= 0 ? (
                          <TrendingUpIcon
                            sx={{ color: "#16a34a", fontSize: 16 }}
                          />
                        ) : (
                          <TrendingDownIcon
                            sx={{ color: "#dc2626", fontSize: 16 }}
                          />
                        )}
                        <Typography
                          sx={{
                            color: expGrowth >= 0 ? "#16a34a" : "#dc2626",
                            fontWeight: "bold",
                            fontSize: "0.75rem",
                          }}
                        >
                          {expGrowth.toFixed(0)}%
                        </Typography>
                      </Box>
                    ) : (
                      "-"
                    )}
                  </TableCell>

                  <TableCell align="center" sx={{ py: 0.75 }}>
                    {impGrowth !== null ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 0.5,
                        }}
                      >
                        {impGrowth >= 0 ? (
                          <TrendingUpIcon
                            sx={{ color: "#16a34a", fontSize: 16 }}
                          />
                        ) : (
                          <TrendingDownIcon
                            sx={{ color: "#dc2626", fontSize: 16 }}
                          />
                        )}
                        <Typography
                          sx={{
                            color: impGrowth >= 0 ? "#16a34a" : "#dc2626",
                            fontWeight: "bold",
                            fontSize: "0.75rem",
                          }}
                        >
                          {impGrowth.toFixed(0)}%
                        </Typography>
                      </Box>
                    ) : (
                      "-"
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
