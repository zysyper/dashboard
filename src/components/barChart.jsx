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

export default function BarAnimation() {
  const theme = useTheme();
  const { records, loading, error } = React.useContext(DataContext);

  const [years, setYears] = React.useState([]);
  const [exportData, setExportData] = React.useState([]);
  const [importData, setImportData] = React.useState([]);
  const [refExport, setRefExport] = React.useState(0);
  const [refImport, setRefImport] = React.useState(0);
  const [unitFilter] = React.useState("USD");

  React.useEffect(() => {
    if (!records) return;

    const filteredRecords = records.filter((item) => {
      if (unitFilter === "ALL") return true;
      return item.satuan === unitFilter;
    });

    const map = {};

    filteredRecords.forEach((item) => {
      if (!item.periode) return;
      const year = item.periode.split("-")[0];

      if (!map[year]) map[year] = { export: 0, import: 0 };

      const val = parseFloat(item.unit) || 0;
      if (item.jenis === "EXPORT") map[year].export += val;
      if (item.jenis === "IMPORT") map[year].import += val;
    });

    const sorted = Object.keys(map).sort();
    const last6 = sorted.slice(-6);
    const display5 = sorted.slice(-5);

    setYears(display5);
    setExportData(display5.map((y) => map[y].export));
    setImportData(display5.map((y) => map[y].import));

    if (last6.length > 5) {
      const referenceYear = last6[0];
      setRefExport(map[referenceYear].export);
      setRefImport(map[referenceYear].import);
    }
  }, [records, unitFilter]);

  const calcPercent = (current, prev) => {
    if (!prev || prev === 0) return 0;
    return ((current - prev) / prev) * 100;
  };

  const calcBalance = (exp, imp) => exp - imp;

  const formatNumber = (num) =>
    new Intl.NumberFormat("id-ID").format(Math.round(num));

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
      <Box sx={{ mt: 1, display: "flex", justifyContent: "center", mb: 2 }}>
        <Chip
          label={
            unitFilter === "ALL"
              ? "Menampilkan semua satuan"
              : `Volume ${unitFilter}`
          }
          color={unitFilter === "ALL" ? "default" : "primary"}
          size="small"
          sx={{ fontSize: "0.75rem" }}
        />
      </Box>

      <BarChart
        height={270}
        xAxis={[
          {
            scaleType: "band",
            data: years,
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
            data: exportData,
            color: theme.palette.mode === "dark" ? "#4ade80" : "#16a34a",
          },
          {
            label: "IMPORT",
            data: importData,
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
              <TableCell sx={{ fontSize: "0.75rem", py: 0.75 }}>Year</TableCell>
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
            {years.map((year, idx) => {
              const bal = calcBalance(exportData[idx], importData[idx]);

              let expGrowth, impGrowth;

              if (idx === 0) {
                expGrowth =
                  refExport > 0 ? calcPercent(exportData[0], refExport) : null;
                impGrowth =
                  refImport > 0 ? calcPercent(importData[0], refImport) : null;
              } else {
                expGrowth = calcPercent(exportData[idx], exportData[idx - 1]);
                impGrowth = calcPercent(importData[idx], importData[idx - 1]);
              }

              return (
                <TableRow key={year}>
                  <TableCell sx={{ fontSize: "0.75rem", py: 0.75 }}>
                    {year}
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontSize: "0.75rem", py: 0.75 }}
                  >
                    {formatNumber(exportData[idx])}
                  </TableCell>

                  <TableCell
                    align="center"
                    sx={{ fontSize: "0.75rem", py: 0.75 }}
                  >
                    {formatNumber(importData[idx])}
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
