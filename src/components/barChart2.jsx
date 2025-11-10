import { ResponsiveBar } from "@nivo/bar";
import { useTheme } from "@mui/material";

export default function Barchart2({ isDash = false }) {
  const theme = useTheme();
  // minimal sample data and keys so the component renders without runtime reference errors
  const data = [
    { country: "AD", value1: 50, value2: 30 },
    { country: "AE", value1: 70, value2: 40 },
    { country: "AF", value1: 60, value2: 20 },
    { country: "AB", value1: 50, value2: 30 },
    { country: "AC", value1: 70, value2: 40 },
    { country: "AL", value1: 60, value2: 20 },
  ];
  const keys = ["value1", "value2"];

  return (
    <ResponsiveBar
      data={data}
      keys={keys}
      indexBy="country"
      groupMode="grouped"
      padding={0.05}
      innerPadding={2}
      labelSkipWidth={12}
      labelSkipHeight={12}
      colors={{ scheme: "paired" }}
      borderColor={{ from: "color", modifiers: [] }}
      theme={{
        text: {
          fontSize: 11,
          fill: theme.palette.text.primary,
        },
        axis: {
          ticks: {
            text: {
              fill: theme.palette.text.secondary,
            },
          },
          legend: {
            text: {
              fill: theme.palette.text.primary,
              fontSize: 12,
            },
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
          },
        },
        grid: {
          line: {
            stroke: theme.palette.divider,
          },
        },
      }}
      legends={[
        {
          dataFrom: "keys",
          anchor: "bottom-right",
          direction: "column",
          translateX: 120,
          itemsSpacing: 3,
          itemWidth: 100,
          itemHeight: 16,
          symbolSize: 12,
          symbolShape: "circle",
        },
      ]}
      axisBottom={{
        legend: "Country",
        legendOffset: 32,
        legendPosition: "middle",
      }}
      axisLeft={{
        legend: "Nilai",
        legendOffset: -40,
        legendPosition: "middle",
        format: (value) =>
          Intl.NumberFormat("en-US", {
            notation: "compact",
            maximumFractionDigits: 1,
          }).format(value),
      }}
      margin={
        isDash
          ? { top: 50, right: 130, bottom: 50, left: 60 }
          : { top: 50, right: 130, bottom: 50, left: 60 }
      }
      labelFormat={(value) =>
        Intl.NumberFormat("en-US", {
          notation: "compact",
          maximumFractionDigits: 1,
        }).format(value)
      }
    />
  );
}
