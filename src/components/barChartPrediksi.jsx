import * as React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Slider from "@mui/material/Slider";
import Stack from "@mui/material/Stack";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";
import { useTheme } from "@mui/material/styles";

export default function PredictionBarChart() {
  const theme = useTheme();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);
  const [warning, setWarning] = React.useState(null);
  const [allData, setAllData] = React.useState([]);
  const [r2Threshold, setR2Threshold] = React.useState(0.6);
  const [predictions, setPredictions] = React.useState([]);
  const [chartData, setChartData] = React.useState({
    periods: [],
    exportData: [],
    importData: [],
  });

  // Note: user-controlled R² threshold is in `r2Threshold` state (0-1)

  React.useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8080/api/prediksi");

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      // Store raw data, we'll process it with current threshold
      const raw = Array.isArray(data) ? data : data.data || [];
      setAllData(raw);
      setWarning(null);

      // Group by periode dan jenis
      // Normalize period: detect date strings (MM-DD-YYYY or M/D/YYYY with optional time)
      const grouped = {};

      function parseMonthYearFromString(str) {
        if (!str || typeof str !== "string") return null;

        // Try to find MM-DD-YYYY or M/D/YYYY (with / or -), possibly followed by time
        const m = str.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
        if (m) {
          const month = Number(m[1]);
          const day = Number(m[2]);
          const year = Number(m[3]);
          if (year && month >= 1 && month <= 12) {
            const dt = new Date(
              year,
              month - 1,
              Math.max(1, Math.min(day || 1, 28))
            );
            const key = `${dt.getFullYear()}-${String(
              dt.getMonth() + 1
            ).padStart(2, "0")}`; // YYYY-MM
            const label = dt.toLocaleString(undefined, {
              month: "short",
              year: "numeric",
            }); // e.g., 'Jan 2026'
            return { key, label };
          }
        }

        // Try to find YYYY-MM-DD or YYYY/MM/DD
        const m2 = str.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
        if (m2) {
          const year = Number(m2[1]);
          const month = Number(m2[2]);
          const dt = new Date(year, month - 1, 1);
          const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(
            2,
            "0"
          )}`;
          const label = dt.toLocaleString(undefined, {
            month: "short",
            year: "numeric",
          });
          return { key, label };
        }

        return null;
      }

      // Use allData so chart shows even when R² values are low
      allData.forEach((item) => {
        // The API may place the date in different fields; prefer `periode` but fall back to `jenis` and `satuan`.
        const candidates = [
          item.periode,
          item.jenis,
          item.satuan,
          item.tanggal,
          item.date,
        ];
        let parsed = null;
        for (const c of candidates) {
          parsed = parseMonthYearFromString(c);
          if (parsed) break;
        }

        // Use parsed key/label when available, otherwise fallback to a safe string key
        const periodKey = parsed
          ? parsed.key
          : String(item.periode || item.jenis || "unknown");
        const periodLabel = parsed
          ? parsed.label
          : String(item.periode || item.jenis || "Unknown");

        if (!grouped[periodKey]) {
          grouped[periodKey] = { export: [], import: [], label: periodLabel };
        }

        // Detect type by examining multiple fields (prefer `satuan` which often contains 'Export'/'Import')
        const typeText = [
          item.satuan,
          item.jenis,
          item.periode,
          item.tipe,
          item.type,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        if (typeText.includes("export")) {
          grouped[periodKey].export.push(item);
        } else if (typeText.includes("import")) {
          grouped[periodKey].import.push(item);
        } else {
          // fallback: if item has a 'nilaiPrediksi' and no type, try to infer by other fields
          // If still ambiguous, skip classification
        }
      });

      // Aggregate by period and take last 12 months (unchanged here - final processing will run in effect when allData set)

      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  // Re-process data whenever raw data or R2 threshold changes
  React.useEffect(() => {
    if (!allData || allData.length === 0) return;

    const filtered = allData.filter(
      (it) => typeof it.r2 === "number" && it.r2 >= 0 && it.r2 >= r2Threshold
    );

    let using = filtered;
    if (filtered.length === 0) {
      using = allData.filter((it) => typeof it.r2 === "number" && it.r2 >= 0);
      setWarning(
        `Tidak ada prediksi dengan R² ≥ ${Math.round(
          r2Threshold * 100
        )}% ; menampilkan semua prediksi dengan R² ≥ 0%.`
      );
    } else {
      setWarning(null);
    }

    const grouped = {};

    function parseMonthYearFromString(str) {
      if (!str || typeof str !== "string") return null;
      const m = str.match(/(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})/);
      if (m) {
        const month = Number(m[1]);
        const day = Number(m[2]);
        const year = Number(m[3]);
        if (year && month >= 1 && month <= 12) {
          const dt = new Date(
            year,
            month - 1,
            Math.max(1, Math.min(day || 1, 28))
          );
          const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(
            2,
            "0"
          )}`;
          const label = dt.toLocaleString(undefined, {
            month: "short",
            year: "numeric",
          });
          return { key, label };
        }
      }
      const m2 = str.match(/(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
      if (m2) {
        const year = Number(m2[1]);
        const month = Number(m2[2]);
        const dt = new Date(year, month - 1, 1);
        const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(
          2,
          "0"
        )}`;
        const label = dt.toLocaleString(undefined, {
          month: "short",
          year: "numeric",
        });
        return { key, label };
      }
      return null;
    }

    using.forEach((item) => {
      const candidates = [
        item.periode,
        item.jenis,
        item.satuan,
        item.tanggal,
        item.date,
      ];
      let parsed = null;
      for (const c of candidates) {
        parsed = parseMonthYearFromString(c);
        if (parsed) break;
      }
      const periodKey = parsed
        ? parsed.key
        : String(item.periode || item.jenis || "unknown");
      const periodLabel = parsed
        ? parsed.label
        : String(item.periode || item.jenis || "Unknown");
      if (!grouped[periodKey])
        grouped[periodKey] = { export: [], import: [], label: periodLabel };
      const typeText = [
        item.satuan,
        item.jenis,
        item.periode,
        item.tipe,
        item.type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (typeText.includes("export")) grouped[periodKey].export.push(item);
      else if (typeText.includes("import"))
        grouped[periodKey].import.push(item);
    });

    const allPeriods = Object.keys(grouped).sort();
    const last12Periods = allPeriods.slice(-12);

    const periodData = last12Periods.map((period) => {
      const exportSum = grouped[period].export.reduce(
        (sum, item) => sum + Math.abs(parseFloat(item.nilaiPrediksi) || 0),
        0
      );
      const importSum = grouped[period].import.reduce(
        (sum, item) => sum + Math.abs(parseFloat(item.nilaiPrediksi) || 0),
        0
      );
      const exportAvgR2 =
        grouped[period].export.length > 0
          ? grouped[period].export.reduce(
              (sum, item) => sum + (Number(item.r2) || 0),
              0
            ) / grouped[period].export.length
          : 0;
      const importAvgR2 =
        grouped[period].import.length > 0
          ? grouped[period].import.reduce(
              (sum, item) => sum + (Number(item.r2) || 0),
              0
            ) / grouped[period].import.length
          : 0;
      const exportAvgMAE =
        grouped[period].export.length > 0
          ? grouped[period].export.reduce(
              (sum, item) => sum + Math.abs(item.mae || 0),
              0
            ) / grouped[period].export.length
          : 0;
      const importAvgMAE =
        grouped[period].import.length > 0
          ? grouped[period].import.reduce(
              (sum, item) => sum + Math.abs(item.mae || 0),
              0
            ) / grouped[period].import.length
          : 0;

      return {
        period: grouped[period].label || period,
        exportValue: exportSum,
        importValue: importSum,
        exportR2: Math.max(0, Math.min(100, exportAvgR2 * 100)), // percentage 0-100
        importR2: Math.max(0, Math.min(100, importAvgR2 * 100)),
        exportMAE: exportAvgMAE,
        importMAE: importAvgMAE,
        exportCount: grouped[period].export.length,
        importCount: grouped[period].import.length,
      };
    });

    setPredictions(periodData);
    setChartData({
      periods: periodData.map((d) => d.period),
      exportData: periodData.map((d) => Math.round(d.exportValue)),
      importData: periodData.map((d) => Math.round(d.importValue)),
    });
  }, [allData, r2Threshold]);

  const formatNumber = (num) =>
    new Intl.NumberFormat("id-ID").format(Math.round(num));

  // Accept either fraction (0-1) or percentage (0-100) and clamp to 0-100
  function formatR2Display(r2) {
    if (r2 === null || r2 === undefined || isNaN(r2)) return "-";
    let pct = Number(r2);
    if (pct <= 1) pct = pct * 100; // convert fraction to percentage
    pct = Math.max(0, Math.min(100, pct));
    return pct.toFixed(1) + "%";
  }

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
      <Stack
        spacing={1}
        direction={{ xs: "column", sm: "row" }}
        alignItems="center"
        justifyContent="center"
        sx={{ mb: 2 }}
      >
        <Box sx={{ minWidth: 200 }}>
          <FormControl fullWidth>
            <FormHelperText sx={{ mb: 0.5 }}>
              Filter R² minimum: {(r2Threshold * 100).toFixed(0)}%
            </FormHelperText>
            <Slider
              value={r2Threshold}
              min={0}
              max={1}
              step={0.05}
              onChange={(_, v) =>
                setR2Threshold(typeof v === "number" ? v : v[0])
              }
              valueLabelDisplay="auto"
              valueLabelFormat={(v) => `${Math.round(v * 100)}%`}
            />
          </FormControl>
        </Box>
        {warning && (
          <Alert severity="info" sx={{ width: { xs: "100%", sm: "auto" } }}>
            {warning}
          </Alert>
        )}
      </Stack>
      <Box sx={{ display: "flex", justifyContent: "center", mb: 2, gap: 1 }}>
        <Chip
          label={`Total Prediksi: ${predictions.length} periode`}
          color="primary"
          size="small"
          sx={{ fontSize: "0.75rem" }}
        />
      </Box>

      {predictions.length === 0 && (
        <Alert severity="info" sx={{ mb: 2 }}>
          Tidak ada data setelah menerapkan filter R² — coba turunkan ambang
          batas.
        </Alert>
      )}

      <BarChart
        height={380}
        xAxis={[
          {
            scaleType: "band",
            data: chartData.periods,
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
            label: "EXPORT (Prediksi)",
            data: chartData.exportData,
            color: theme.palette.mode === "dark" ? "#4ade80" : "#16a34a",
          },
          {
            label: "IMPORT (Prediksi)",
            data: chartData.importData,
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
          mt: 3,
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
              <TableCell
                sx={{ fontSize: "0.75rem", py: 0.75, fontWeight: 600 }}
              >
                Periode
              </TableCell>
              <TableCell
                align="center"
                colSpan={2}
                sx={{ fontSize: "0.75rem", py: 0.75, fontWeight: 600 }}
              >
                Nilai Prediksi (USD)
              </TableCell>
              <TableCell
                align="center"
                colSpan={2}
                sx={{ fontSize: "0.75rem", py: 0.75, fontWeight: 600 }}
              >
                Akurasi (R²)
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ py: 0.5 }} />
              <TableCell align="center" sx={{ fontSize: "0.7rem", py: 0.5 }}>
                Export
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.7rem", py: 0.5 }}>
                Import
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.7rem", py: 0.5 }}>
                Export
              </TableCell>
              <TableCell align="center" sx={{ fontSize: "0.7rem", py: 0.5 }}>
                Import
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {predictions.map((pred) => (
              <TableRow key={pred.period} hover>
                <TableCell sx={{ fontSize: "0.75rem", py: 0.75 }}>
                  {pred.period}
                </TableCell>

                <TableCell
                  align="center"
                  sx={{ fontSize: "0.75rem", py: 0.75 }}
                >
                  {pred.exportValue > 0 ? formatNumber(pred.exportValue) : "-"}
                </TableCell>

                <TableCell
                  align="center"
                  sx={{ fontSize: "0.75rem", py: 0.75 }}
                >
                  {pred.importValue > 0 ? formatNumber(pred.importValue) : "-"}
                </TableCell>

                <TableCell align="center" sx={{ py: 0.75 }}>
                  {pred.exportR2 > 0 ? (
                    <Chip
                      label={formatR2Display(pred.exportR2)}
                      size="small"
                      sx={{
                        backgroundColor:
                          pred.exportR2 >= 80
                            ? "#16a34a" // Sangat baik (hijau)
                            : pred.exportR2 >= 60
                            ? "#ea580c" // Cukup baik (oranye)
                            : "#dc2626", // Lemah (merah)
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "0.65rem",
                        height: "20px",
                      }}
                    />
                  ) : (
                    "-"
                  )}
                </TableCell>

                <TableCell align="center" sx={{ py: 0.75 }}>
                  {pred.importR2 > 0 ? (
                    <Chip
                      label={formatR2Display(pred.importR2)}
                      size="small"
                      sx={{
                        backgroundColor:
                          pred.importR2 >= 80
                            ? "#16a34a" // Sangat baik (hijau)
                            : pred.importR2 >= 60
                            ? "#ea580c" // Cukup baik (oranye)
                            : "#dc2626", // Lemah (merah)
                        color: "white",
                        fontWeight: "bold",
                        fontSize: "0.65rem",
                        height: "20px",
                      }}
                    />
                  ) : (
                    "-"
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2, display: "flex", justifyContent: "center", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: "#16a34a",
              borderRadius: "2px",
            }}
          />
          <Typography sx={{ fontSize: "0.7rem" }}>
            R² ≥ 80% (Sangat Baik)
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Box
            sx={{
              width: 12,
              height: 12,
              backgroundColor: "#ea580c",
              borderRadius: "2px",
            }}
          />
          <Typography sx={{ fontSize: "0.7rem" }}>
            R² 60-80% (Cukup Baik)
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
