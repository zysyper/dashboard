import { Box, Typography, Paper, Stack } from "@mui/material";
import Piechart from "../../components/pieChart";
import Barchart from "../../components/barChart";
import GeographyChart from "../../components/geo"; // ✅ ضفنا الماب هنا

export default function Row3() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 2,
      }}
    >
      {/* ====== Campaign Pie Chart ====== */}
      <Paper sx={{ p: 2 }}>
        <Typography color="secondary.main" fontWeight="bold" fontSize={22}>
          Campaign
        </Typography>

        <Box sx={{ height: 200 }}>
          <Piechart isDash={true} />
        </Box>

        <Stack spacing={0.5} mt={1}>
          <Typography variant="body1" fontWeight="bold" textAlign='center'>
            $48,352 revenue generated
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign='center'>
            includes extra misc expenditures and costs
          </Typography>
        </Stack>
      </Paper>

      {/* ====== Sales Quantity Bar Chart ====== */}
      <Paper sx={{ p: '16px 16px 0' }}>
        <Typography color="secondary.main" fontWeight="bold" fontSize={22}>
          Sales Quantity
        </Typography>

        <Box sx={{ height: 300 }}>
          <Barchart isDash={true} />
        </Box>
      </Paper>

      {/* ====== Geography Map ====== */}
      <Paper sx={{ p: 2 }}>
        <Typography color="secondary.main" fontWeight="bold" fontSize={22}>
          Geography Based Traffic
        </Typography>

        <Box sx={{ height: 250, mt: 1 }}>
          <GeographyChart isDash={true} />
        </Box>
      </Paper>
    </Box>
  );
}
