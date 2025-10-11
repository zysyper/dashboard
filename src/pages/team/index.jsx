import { DataGrid } from "@mui/x-data-grid";
import { rows, columns } from "./team-data";
import { Box } from "@mui/material";
import Header from "../../components/header";

export default function Team() {
  return (
    <>
      <Header title='Team' subTitle='Managing Team Members' />
      <Box
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", md: "1200px" },
          margin: "auto",
          overflowX: "auto",
        }}
      >

        <DataGrid
          rows={rows}
          columns={columns}
          sx={{
            minWidth: "850px",
          }}
        />
      </Box>
    </>
  );
}
