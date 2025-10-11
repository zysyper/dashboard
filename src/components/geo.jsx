import { Box, useTheme, useMediaQuery } from "@mui/material";
import { ResponsiveChoropleth } from "@nivo/geo";
import data from "../pages/geography/data";
import worldCountries from "../pages/geography/world_countries.json";

export default function GeographyChart({ isDash }) {
  const theme = useTheme();
  const isDark = theme.palette.mode === "dark";
  const isMobile = useMediaQuery("(max-width:600px)");

  return (
    <Box sx={{ height: "100%", width: "100%" }}>
      <ResponsiveChoropleth
        projectionScale={isDash ? 50 : isMobile ? 65 : 155}
        projectionTranslation={isMobile ? [0.5, 0.55] : [0.5, 0.5]}
        data={data}
        features={worldCountries.features}
       margin={{ top: isMobile?-150:0, right: 0, bottom: 0, left: 0 }}
        colors="nivo"
        domain={[0, 1000000]}
        unknownColor="#666666"
        label="properties.name"
        valueFormat=".2s"
        enableGraticule={false}
        graticuleLineColor="#dddddd"
        borderWidth={0.5}
        borderColor={isDark ? "#1f2937" : "#152538"}
        legends={
          isDash
            ? [] // ✅ إخفاء الـ legends في الداش
            : [
                {
                  anchor: isMobile ? "bottom" : "bottom-left",
                  direction: "column",
                  justify: true,
                  translateX: isMobile ? 0 : 20,
                  translateY: isMobile ? 40 : -100,
                  itemsSpacing: 4,
                  itemWidth: isMobile ? 80 : 94,
                  itemHeight: 18,
                  itemDirection: "left-to-right",
                  itemTextColor: isDark ? "#fff" : "#444444",
                  itemOpacity: 0.85,
                  symbolSize: 18,
                },
              ]
        }
        theme={{
          text: {
            fill: isDark ? "#f3f4f6" : "#111827",
          },
          tooltip: {
            container: {
              background: isDark ? "#1e293b" : "#ffffff",
              color: isDark ? "#f9fafb" : "#111827",
              fontSize: 12,
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
            },
          },
        }}
      />
    </Box>
  );
}
