import { useContext, useMemo } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import { DataContext } from "../context/DataContext";
import { Box, Typography, Chip } from "@mui/material";

export default function TradePieChart({
  unitType = "KG",
  jenisType = "IMPORT",
  selectedYear = "all",
}) {
  const { records } = useContext(DataContext);

  const chartData = useMemo(() => {
    if (!records || records.length === 0) return [];

    // Filter berdasarkan jenis (IMPORT/EXPORT)
    let filteredRecords = records.filter(
      (record) => record.jenis === jenisType
    );

    // Filter berdasarkan tahun jika dipilih
    if (selectedYear !== "all") {
      filteredRecords = filteredRecords.filter((record) =>
        record.periode.startsWith(selectedYear)
      );
    }

    // Kelompokkan data berdasarkan negara
    const grouped = filteredRecords.reduce((acc, record) => {
      const key = record.negara;
      if (!acc[key]) {
        acc[key] = {
          negara: record.negara,
          totalKG: 0,
          totalUSD: 0,
        };
      }
      // Pisahkan berdasarkan satuan
      if (record.satuan === "KG") {
        acc[key].totalKG += record.unit || 0;
      } else if (record.satuan === "USD") {
        acc[key].totalUSD += record.unit || 0;
      }
      return acc;
    }, {});

    // Pilih total berdasarkan unitType
    const dataArray = Object.values(grouped).map((item) => ({
      negara: item.negara,
      total: unitType === "KG" ? item.totalKG : item.totalUSD,
    }));

    // Hitung total untuk persentase
    const grandTotal = dataArray.reduce((sum, item) => sum + item.total, 0);

    // Format data untuk pie chart dengan persentase
    const formattedData = dataArray
      .map((item, index) => ({
        id: index,
        value: item.total,
        label: item.negara,
        percentage:
          grandTotal > 0 ? ((item.total / grandTotal) * 100).toFixed(1) : 0,
      }))
      .filter((item) => item.value > 0)
      .sort((a, b) => b.value - a.value);

    return formattedData;
  }, [records, unitType, jenisType, selectedYear]);

  // Value formatter untuk tooltip
  const valueFormatter = (value) => {
    const item = chartData.find((d) => d.value === value.value);
    const formattedValue =
      unitType === "KG"
        ? `${value.value.toLocaleString()} KG`
        : `$${value.value.toLocaleString()}`;
    return `${item?.label}: ${formattedValue} (${item?.percentage}%)`;
  };

  return (
    <Box sx={{ padding: 3 }}>
      <Chip
        label={`${jenisType} - Volume ${unitType} - Tahun ${selectedYear}`}
        color="primary"
        size="small"
        sx={{ fontSize: "0.75rem", fontWeight: 600, mb: 2 }}
      />

      {chartData.length > 0 ? (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <PieChart
            series={[
              {
                data: chartData,
                highlightScope: { fade: "global", highlight: "item" },
                faded: {
                  innerRadius: 30,
                  additionalRadius: -30,
                  color: "gray",
                },
                valueFormatter: valueFormatter,
              },
            ]}
            height={300}
            width={400}
          />
        </Box>
      ) : (
        <Typography sx={{ textAlign: "center", color: "#888", marginTop: 6 }}>
          Tidak ada data {jenisType.toLowerCase()} untuk {unitType}
          {selectedYear !== "all" && ` tahun ${selectedYear}`}
        </Typography>
      )}

      {/* Legend dengan persentase */}
      {chartData.length > 0 && (
        <Box sx={{ mt: 3, maxHeight: 300, overflow: "auto" }}>
          {chartData.map((item, index) => (
            <Box
              key={index}
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 1,
                borderBottom: "1px solid #eee",
              }}
            >
              <Typography variant="body2">{item.label}</Typography>
              <Typography variant="body2" sx={{ fontWeight: 600 }}>
                {item.percentage}% (
                {unitType === "KG"
                  ? `${item.value.toLocaleString()} KG`
                  : `$${item.value.toLocaleString()}`}
                )
              </Typography>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
}
