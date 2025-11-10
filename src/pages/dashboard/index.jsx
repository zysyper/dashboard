import Row1 from "./row1";
import Row2 from "./row2";
import Row3 from "./row3";
import Button from "@mui/material/Button";
import FileDownloadIcon from "@mui/icons-material/FileUpload";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Header from "../../components/header";
import { useMediaQuery } from "@mui/material";
import Row from "./row";
import LineChartPelabuhan from "../../components/lineChartPelabuhan";
import LineChartTahun from "../../components/lineChartTahun";

export default function Dashboard() {
  const isMobile = useMediaQuery("(max-width:600px)");
  return (
    <Stack spacing={2}>
      <Stack
        direction={isMobile ? "column" : "row"}
        justifyContent="space-between"
        alignItems={isMobile ? "start" : "center"}
      >
        <Header title="" subTitle="" />
        <Button
          variant="contained"
          startIcon={<FileDownloadIcon />}
          sx={{
            textTransform: "capitalize",
            alignSelf: isMobile ? "end" : null,
          }}
        >
          Upload CSV
        </Button>
      </Stack>
      {/* <Row1 /> */}
      <Row2 />
      <Row3 />
      {/* <Row /> */}
      <LineChartPelabuhan />
      <LineChartTahun />
    </Stack>
  );
}
