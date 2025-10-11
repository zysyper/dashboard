import { DataGrid } from "@mui/x-data-grid";
import { Box } from "@mui/material";
import { rows, columns } from "./balances-data";
import Header from "../../components/header";
export default function Balances() {
  return (
    <>
      <Header title='Invoices' subTitle='List of Invoice Balances'/>
      <Box
        sx={{
          width: "100%",
          maxWidth: { xs: "100%", md: "1200px" },
          margin: "auto",
          overflowX: "auto",
        }}
      >
        <DataGrid
          checkboxSelection
          rows={rows}
          columns={columns}
          sx={{
            minWidth: "700px",
          }}
        />
      </Box>
    </>
  );
}
