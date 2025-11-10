import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import Paper from "@mui/material/Paper";
import Linechart from "../../components/lineChart";
import Piechart from "../../components/pieChart";
import Barchart2 from "../../components/barChart2";

export default function Row2() {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: 3,
        mt: 2,
      }}
    >
      {/* � Line Chart */}
      <Box
        sx={{
          p: 3,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow:
            "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          transition: "box-shadow 0.3s ease-in-out",
          "&:hover": {
            boxShadow:
              "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
          },
        }}
      >
        <Typography color="secondary.main" fontWeight="bold" fontSize={22}>
          Line Chart
        </Typography>
        <Box sx={{ height: 400 }}>
          <Linechart />
        </Box>
      </Box>

      {/* � Bar Chart */}
      <Box
        sx={{
          p: 3,
          bgcolor: "background.paper",
          borderRadius: 2,
          boxShadow:
            "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
          transition: "box-shadow 0.3s ease-in-out",
          "&:hover": {
            boxShadow:
              "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
          },
        }}
      >
        <Typography color="secondary.main" fontWeight="bold" fontSize={22}>
          Bar Chart
        </Typography>
        <Box sx={{ height: 400 }}>
          <Barchart2 />
        </Box>
      </Box>
    </Box>
  );
}
