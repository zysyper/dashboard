import { Box } from "@mui/material";
import Barchart2 from "../../components/barChart2";
import Header from "../../components/header";
export default function BarChart() {
  return (
    <Box
      sx={{
        height: "75vh",
        width: "100%",
        minWidth: "400px",
        overflow: "hidden",
        paddingBottom: 10,
      }}
    >
      <Header title="Bar" subTitle="Simple Bar Chart" />

      <Barchart2 />
    </Box>
  );
}
