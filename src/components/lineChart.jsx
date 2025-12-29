import { useContext, useMemo } from "react";
import { LineChart } from "@mui/x-charts/LineChart";
import {
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Stack,
} from "@mui/material";
import { DataContext } from "../context/DataContext";

function TradeLineChart({ unitType = "KG" }) {
  const { records, loading, error } = useContext(DataContext);

  // Proses data untuk chart
  const chartData = useMemo(() => {
    if (!records || records.length === 0) return null;

    // Ambil tahun saat ini
    const currentYear = new Date().getFullYear();
    const startYear = currentYear - 4; // 5 tahun terakhir

    // Filter data 5 tahun terakhir berdasarkan unitType
    const filteredRecords = records.filter((record) => {
      if (unitType === "KG" && record.satuan !== "KG") return false;
      if (unitType === "USD" && record.satuan !== "USD") return false;
      if (!record.periode) return false;

      const year = parseInt(record.periode.split("-")[0]);
      return year >= startYear && year <= currentYear;
    });

    // Group data per bulan-tahun untuk IMPORT dan EXPORT
    const importData = {};
    const exportData = {};

    filteredRecords.forEach((record) => {
      const [year, month] = record.periode.split("-");
      const key = `${year}-${month}`;

      if (record.jenis === "IMPORT") {
        if (!importData[key]) importData[key] = 0;
        importData[key] += record.unit || 0;
      } else if (record.jenis === "EXPORT") {
        if (!exportData[key]) exportData[key] = 0;
        exportData[key] += record.unit || 0;
      }
    });

    // Buat array untuk semua bulan dari startYear-01 hingga currentYear-12
    const importMonthly = [];
    const exportMonthly = [];
    const labels = [];

    for (let year = startYear; year <= currentYear; year++) {
      for (let month = 1; month <= 12; month++) {
        const monthStr = month.toString().padStart(2, "0");
        const key = `${year}-${monthStr}`;

        importMonthly.push(importData[key] || 0);
        exportMonthly.push(exportData[key] || 0);

        // Format label (Jan 2021, Feb 2021, dst)
        const monthNames = [
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "Mei",
          "Jun",
          "Jul",
          "Agu",
          "Sep",
          "Okt",
          "Nov",
          "Des",
        ];
        labels.push(`${monthNames[month - 1]} ${year}`);
      }
    }

    return {
      labels,
      import: importMonthly,
      export: exportMonthly,
    };
  }, [records, unitType]);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight={400}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent>
          <Typography color="error">Error: {error}</Typography>
        </CardContent>
      </Card>
    );
  }

  if (!chartData || chartData.labels.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography>Tidak ada data untuk ditampilkan</Typography>
        </CardContent>
      </Card>
    );
  }

  return (
    <Box>
      <Stack
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        mb={3}
        mt={2}
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h5" gutterBottom>
            Data Export & Import 5 Tahun Terakhir
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Total unit perdagangan per bulan dalam {unitType}
          </Typography>
        </Box>
      </Stack>

      <Box sx={{ width: "100%", height: 500 }}>
        <LineChart
          xAxis={[
            {
              data: Array.from(
                { length: chartData.labels.length },
                (_, i) => i
              ),
              scaleType: "point",
              valueFormatter: (value) => chartData.labels[value] || "",
            },
          ]}
          series={[
            {
              data: chartData.export,
              label: `Export (${unitType})`,
              color: "#2e7d32",
              showMark: false,
            },
            {
              data: chartData.import,
              label: `Import (${unitType})`,
              color: "#1976d2",
              showMark: false,
            },
          ]}
          height={450}
          margin={{ left: 30, right: 30, top: 30, bottom: 30 }}
          slotProps={{
            legend: {
              direction: "row",
              position: { vertical: "top", horizontal: "middle" },
              padding: 0,
            },
          }}
          sx={{
            "& .MuiChartsAxis-tickLabel": {
              fontSize: "0.7rem",
              fontStyle: "italic",
            },
            "& .MuiChartsAxis-bottom .MuiChartsAxis-tickLabel": {
              transform: "rotate(-45deg) translateX(-10px)",
            },
          }}
          grid={{ vertical: true, horizontal: true }}
        />
      </Box>
    </Box>
  );
}

export default TradeLineChart;
