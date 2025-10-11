import { Box, useMediaQuery } from "@mui/material";
import GeographyChart from "../../components/geo";
import Header from "../../components/header";

export default function Geography() {
  const isMobile = useMediaQuery("(max-width:600px)");
  return (
    <Box sx={{
      height: isMobile ? "90vh" : "80vh",
      width: "100%",
      overflow:'hidden'
    }}>
      <Header title='Geography' subTitle='Simple Geography Chart' />
      <GeographyChart />
    </Box>

  )


}