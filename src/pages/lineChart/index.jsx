import { Box } from "@mui/material"
import Linechart from "../../components/lineChart"
import Header from "../../components/header";
export default function LineChart() {
    return (
        <Box sx={{ height: "75vh" ,overflow:'hidden' , paddingBottom:10}}>
            <Header title='Line' subTitle='Simple Line Chart'/>
            <Linechart />
        </Box>
    )
}