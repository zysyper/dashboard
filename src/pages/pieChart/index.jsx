import { Box, useTheme } from "@mui/material";
import Piechart from "../../components/pieChart";
import Header from "../../components/header";
export default function PieChart() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        height: "100vh",
        width: "90%",
        bgcolor: theme.palette.background.default,
        borderRadius: 2,
        overflow: "hidden",
        paddingBottom: 10,
      }}
    >
      <Header title="Pie" subTitle="Simple Pie Chart" />
      <Piechart />
    </Box>
  );
}
