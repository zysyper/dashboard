import { Box } from "@mui/material";
import Barchart from "../../components/barChart";
import Header from "../../components/header";
export default function BarChart() {
  return (
    <Box
    sx={{
      height: "75vh",
      width: "100%",
      minWidth: "400px",
      overflow:'hidden',
      paddingBottom:10
    }}
    >
    <Header title='Bar' subTitle='Simple Bar Chart'/>
      
      <Barchart />
    </Box>
  );
}
