
import { DataGrid, GridToolbar } from "@mui/x-data-grid";
import { rows, columns } from "./contacts-data";
import { Box } from "@mui/material";
import Header from "../../components/header";
export default function Contacts() {
  return (
    <>
    <Header title='Contacts' subTitle='List of contacts for Future Reference'/>
      <Box
      sx={{
        width: "100%",
        maxWidth: { xs: "100%", md: "1200px" },
        margin: "auto",
        overflowX: "auto", // 👈 يخلي الجدول يقدر يسكروول أفقي
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        slots={{ toolbar: GridToolbar }}
        showToolbar
        sx={{
          minWidth: {xs:"1200px" , md:1000}, // 👈 يضمن إن الجدول مش يضغط الأعمدة زيادة
        }}
      />
    </Box>
    </>
  );
}
