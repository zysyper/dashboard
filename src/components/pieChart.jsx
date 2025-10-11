import { ResponsivePie } from "@nivo/pie";
import { Box, useTheme, Typography, useMediaQuery } from "@mui/material";

const data = [
  { id: "Admin", label: "Admin", value: 10 },
  { id: "Manager", label: "Manager", value: 25 },
  { id: "User", label: "User", value: 50 },
  { id: "Guest", label: "Guest", value: 8 },
  { id: "Support", label: "Support", value: 12 },
];

export default function Piechart({ isDash = false }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        height: "100%",
        position: "relative",
        overflowX: "hidden", // 👈 يمنع scroll الجانبي
        overflowY: "hidden",
      }}
    >
      {!isDash && (
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ color: theme.palette.text.primary }}
        >
          Users Distribution by Role
        </Typography>
      )}

      <ResponsivePie
        data={data}
        enableArcLinkLabels={!isDash}
        margin={
          isDash
            ? { top: 10, right: 10, bottom: 10, left: 10 }
            : { top: 40, right: 40, bottom: isMobile ? 150 : 80, left: 40 }
        }
        innerRadius={.65}
        padAngle={0.6}
        cornerRadius={1}
        activeOuterRadiusOffset={8}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor={theme.palette.text.primary}
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: "color" }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{
          from: "color",
          modifiers: [["darker", 2]],
        }}
        legends={
          isDash
            ? []
            : [
                {
                  anchor: "bottom",
                  direction:  "row",
                  translateY: isMobile ? 110 : 36,
                  itemWidth: isMobile ? 67 : 100,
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
