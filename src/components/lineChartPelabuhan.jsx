import { useEffect, useState } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";

export default function BeaCukaiLineCharts() {
  const [rawData, setRawData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/bea-cukai/data")
      .then((res) => res.json())
      .then((res) => {
        setRawData(Array.isArray(res) ? res : res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const byPelabuhan = groupBy(rawData, "pelabuhan");

  return (
    <Box>
      <ChartSection title="Berdasarkan Pelabuhan" data={byPelabuhan} />
    </Box>
  );
}

function formatNumber(value) {
  if (value >= 1_000_000_000)
    return (value / 1_000_000_000).toFixed(1) + "B USD";
  if (value >= 1_000_000) return (value / 1_000_000).toFixed(1) + "M USD";
  if (value >= 1_000) return (value / 1_000).toFixed(1) + "K USD";
  return value + " USD";
}

const MONTH_ORDER = [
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

function groupBy(data, key) {
  if (!Array.isArray(data)) return [];

  const grouped = {};

  data.forEach((item) => {
    const groupName = item[key];
    const month = formatMonth(item.bulan);

    if (!grouped[groupName]) {
      grouped[groupName] = MONTH_ORDER.reduce(
        (obj, m) => ({ ...obj, [m]: 0 }),
        {}
      );
    }

    grouped[groupName][month] += item.nilai;
  });

  return Object.entries(grouped).map(([id, months]) => ({
    id,
    data: MONTH_ORDER.map((m) => ({
      x: m,
      y: months[m] ?? 0,
    })),
  }));
}

function formatMonth(bulanStr) {
  const monthMap = {
    Januari: "Jan",
    Februari: "Feb",
    Maret: "Mar",
    April: "Apr",
    Mei: "May",
    Juni: "Jun",
    Juli: "Jul",
    Agustus: "Aug",
    September: "Sep",
    Oktober: "Oct",
    November: "Nov",
    Desember: "Dec",
  };
  const name = bulanStr.split("] ")[1];
  return monthMap[name] || name;
}

function ChartSection({ data }) {
  const theme = useTheme();

  return (
    <Box height={400} my={1}>
      <ResponsiveLine
        data={data}
        margin={{ top: 20, right: 110, bottom: 40, left: 70 }}
        xScale={{ type: "point" }}
        yScale={{ type: "linear", min: 0, max: "auto" }}
        curve="monotoneX"
        lineWidth={2}
        pointSize={6}
        pointColor={theme.palette.background.paper}
        pointBorderWidth={2}
        pointBorderColor={{ from: "serieColor" }}
        pointLabelYOffset={-12}
        enableArea={true}
        areaBaselineValue={0}
        areaOpacity={0.1}
        useMesh={true}
        enableGridX={false}
        colors={["#e57373", "#81c784", "#64b5f6", "#ffd54f"]}
        axisTop={null}
        axisRight={null}
        axisBottom={{
          orient: "bottom",
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          fontSize: 12,
        }}
        axisLeft={{
          orient: "left",
          tickSize: 5,
          tickPadding: 5,
          tickRotation: 0,
          format: formatNumber,
          fontSize: 12,
        }}
        gridYValues={5}
        theme={{
          axis: {
            ticks: {
              text: {
                fill: theme.palette.text.secondary,
                fontSize: 11,
              },
              line: {
                stroke: theme.palette.divider,
              },
            },
          },
          grid: {
            line: {
              stroke: theme.palette.divider,
              strokeWidth: 1,
              strokeDasharray: "4 4",
            },
          },
          crosshair: {
            line: {
              stroke: theme.palette.text.secondary,
              strokeWidth: 1,
              strokeOpacity: 0.35,
            },
          },
          legends: {
            text: {
              fill: theme.palette.text.primary,
              fontSize: 12,
            },
          },
          tooltip: {
            container: {
              background: theme.palette.background.paper,
              color: theme.palette.text.primary,
              fontSize: "12px",
              borderRadius: "4px",
              boxShadow: theme.shadows[3],
              padding: "8px 12px",
            },
          },
        }}
        legends={[
          {
            anchor: "right",
            direction: "column",
            justify: false,
            translateX: 100,
            translateY: 0,
            itemsSpacing: 4,
            itemDirection: "left-to-right",
            itemWidth: 80,
            itemHeight: 20,
            symbolSize: 10,
            symbolShape: "circle",
            itemTextColor: theme.palette.text.secondary,
            effects: [
              {
                on: "hover",
                style: {
                  itemTextColor: theme.palette.primary.main,
                },
              },
            ],
          },
        ]}
      />
    </Box>
  );
}
