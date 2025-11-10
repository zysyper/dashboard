import { Box, Typography, Paper, Stack } from "@mui/material";
import Barchart2 from "../../components/barChart2";

export default function Row() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 2,
      }}
    >
      <Barchart2 />
    </Box>
  );
}
