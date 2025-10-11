import { Box, useTheme, useMediaQuery } from "@mui/material";
import { ResponsiveLine } from "@nivo/line";

export default function Linechart() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); 

  return (
   
      <ResponsiveLine
        data={data}
        curve="catmullRom"
        margin={{ top: 50, right: isMobile ? 20 : 110, bottom: 60, left: 60 }}
        yScale={{
          type: "linear",
          min: "auto",
          max: "auto",
          stacked: false,
          reverse: false,
        }}
        axisBottom={{
          legend: "Months",
          legendOffset: 31,
          legendPosition: "middle",
        }}
        axisLeft={{
          legend: "Users Count",
          legendOffset: -40,
          legendPosition: "middle",
        }}
        pointSize={8}
        pointColor={{ theme: "background" }}
        pointBorderWidth={2}
        pointBorderColor={{ from: "seriesColor" }}
        pointLabelYOffset={-12}
        enableTouchCrosshair={true}
        useMesh={true}
        legends={[
          {
            anchor: isMobile ? "bottom" : "bottom-right", 
            direction: isMobile ? "row" : "column",
            translateY: isMobile ? 60 : 0,
            translateX: isMobile ? 0 : 100,
            itemWidth: 80,
            itemHeight: 22,
            symbolShape: "circle",
            itemTextColor: theme.palette.text.primary,
          },
        ]}
        theme={{
          textColor: theme.palette.text.primary,
          axis: {
            ticks: { text: { fill: theme.palette.text.primary } },
            legend: { text: { fill: theme.palette.text.primary } },
          },
          grid: {
            line: { stroke: theme.palette.divider, strokeWidth: 1 },
          },
          tooltip: {
            container: {
              background: theme.palette.background.paper,
              color: theme.palette.text.primary,
              fontSize: 12,
            },
          },
        }}
      />
    
  );
}


const data = [
  {
    id: "Admins",
    data: [
      { x: "Jan", y: 5 },
      { x: "Feb", y: 8 },
      { x: "Mar", y: 12 },
      { x: "Apr", y: 9 },
      { x: "May", y: 14 },
      { x: "Jun", y: 11 },
      { x: "Jul", y: 15 },
      { x: "Aug", y: 10 },
      { x: "Sep", y: 18 },
      { x: "Oct", y: 20 },
      { x: "Nov", y: 17 },
      { x: "Dec", y: 22 },
    ],
  },
  {
    id: "Managers",
    data: [
      { x: "Jan", y: 10 },
      { x: "Feb", y: 12 },
      { x: "Mar", y: 14 },
      { x: "Apr", y: 13 },
      { x: "May", y: 18 },
      { x: "Jun", y: 15 },
      { x: "Jul", y: 20 },
      { x: "Aug", y: 17 },
      { x: "Sep", y: 22 },
      { x: "Oct", y: 25 },
      { x: "Nov", y: 23 },
      { x: "Dec", y: 28 },
    ],
  },
  {
    id: "Users",
    data: [
      { x: "Jan", y: 50 },
      { x: "Feb", y: 55 },
      { x: "Mar", y: 60 },
      { x: "Apr", y: 65 },
      { x: "May", y: 70 },
      { x: "Jun", y: 80 },
      { x: "Jul", y: 85 },
      { x: "Aug", y: 90 },
      { x: "Sep", y: 95 },
      { x: "Oct", y: 100 },
      { x: "Nov", y: 105 },
      { x: "Dec", y: 110 },
    ],
  },
  {
    id: "Guests",
    data: [
      { x: "Jan", y: 20 },
      { x: "Feb", y: 18 },
      { x: "Mar", y: 22 },
      { x: "Apr", y: 25 },
      { x: "May", y: 28 },
      { x: "Jun", y: 26 },
      { x: "Jul", y: 30 },
      { x: "Aug", y: 35 },
      { x: "Sep", y: 32 },
      { x: "Oct", y: 38 },
      { x: "Nov", y: 36 },
      { x: "Dec", y: 40 },
    ],
  },
];
