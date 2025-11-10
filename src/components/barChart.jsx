import { ResponsiveBar } from "@nivo/bar";
import { useTheme } from "@mui/material";

const data = [
  { country: "USA", sales: 120, profit: 80 },
  { country: "UK", sales: 90, profit: 60 },
  { country: "Germany", sales: 100, profit: 70 },
  { country: "Egypt", sales: 70, profit: 50 },
  { country: "India", sales: 110, profit: 65 },
];

export default function Barchart({ isDash = false }) {
  const theme = useTheme();

  return (
    <ResponsiveBar
      data={data}
      keys={["sales", "profit"]}
      indexBy="country"
      margin={
        isDash
          ? { top: 20, right: 20, bottom: 30, left: 30 }
          : { top: 50, right: 130, bottom: 50, left: 60 }
      }
      padding={0.3}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={{ scheme: "tableau10" }}
      borderColor={{
        from: "color",
        modifiers: [["darker", 1.6]],
      }}
      axisTop={null}
      axisRight={null}
      axisBottom={
        isDash
          ? null
          : {
              tickSize: 5,
              tickPadding: 5,
              legend: "Country",
              legendPosition: "middle",
              legendOffset: 32,
            }
      }
      axisLeft={
        isDash
          ? null
          : {
              tickSize: 5,
              tickPadding: 5,
              legend: "Value",
              legendPosition: "middle",
              legendOffset: -50,
            }
      }
      labelSkipWidth={12}
      labelSkipHeight={12}
      labelTextColor={theme.palette.text.primary}
      legends={
        isDash
          ? []
          : [
              {
                dataFrom: "keys",
                anchor: "bottom-right",
                direction: "column",
                translateX: 120,
                itemWidth: 100,
                itemHeight: 20,
                symbolSize: 20,
                itemTextColor: theme.palette.text.primary,
              },
            ]
      }
      theme={{
        textColor: theme.palette.text.primary,
        axis: {
          ticks: {
            text: { fill: theme.palette.text.primary },
          },
          legend: {
            text: { fill: theme.palette.text.primary },
          },
        },
        legends: {
          text: { fill: theme.palette.text.primary },
        },
        tooltip: {
          container: {
            background: theme.palette.background.paper,
            color: theme.palette.text.primary,
            fontSize: 12,
          },
        },
      }}
      role="application"
      ariaLabel="Nivo bar chart"
      barAriaLabel={(e) =>
        `${e.id}: ${e.formattedValue} in country: ${e.indexValue}`
      }
    />
  );
}
