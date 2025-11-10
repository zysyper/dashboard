import { ResponsivePie } from "@nivo/pie";
import { Box, useTheme, Typography, useMediaQuery } from "@mui/material";
import { useEffect, useState } from "react";

export default function Piechart({ isDash = false }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/bea-cukai/statistics/country")
      .then((res) => res.json())
      .then((res) => {
        if (res.success && res.data) {
          const formatted = Object.entries(res.data).map(([key, value]) => ({
            id: key,
            label: key,
            value: value,
          }));
          setChartData(formatted);
        }
      })
      .catch((err) => console.error("Error loading pie data:", err));
  }, []);

  return (
    <Box sx={{ height: "100%", position: "relative", overflow: "hidden" }}>
      <ResponsivePie
        data={chartData}
        enableArcLinkLabels={!isDash}
        margin={
          isDash
            ? { top: 10, right: 10, bottom: 10, left: 10 }
            : { top: 40, right: 40, bottom: isMobile ? 150 : 80, left: 40 }
        }
        innerRadius={0.65}
        padAngle={0.6}
        cornerRadius={1}
        activeOuterRadiusOffset={8}
        legends={
          isDash
            ? []
            : [
                {
                  anchor: "bottom",
                  direction: "row",
                  translateY: isMobile ? 110 : 36,
                  itemWidth: isMobile ? 67 : 150,
                  itemHeight: 18,
                  symbolShape: "circle",
                  itemTextColor: theme.palette.text.primary,
                },
              ]
        }
        theme={{
          textColor: theme.palette.text.primary,
          tooltip: {
            container: {
              background: theme.palette.background.paper,
              color: theme.palette.text.primary,
              fontSize: 12,
            },
          },
        }}
      />
    </Box>
  );
}
