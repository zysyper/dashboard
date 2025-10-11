import { DataGrid } from "@mui/x-data-grid";
import { Chip } from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";

export const rows = [
  { id: 1, name: "Mohammed", email: "mhmd@gmail.com", age: 25, phone: "01012345678", access: "Admin" },
  { id: 2, name: "Nasser", email: "nasser@yahoo.com", age: 30, phone: "01198765432", access: "User" },
  { id: 3, name: "Omar", email: "omar@hotmail.com", age: 28, phone: "01234567890", access: "Manager" },
  { id: 4, name: "Ali", email: "ali@gmail.com", age: 22, phone: "01567893456", access: "User" },
  { id: 5, name: "Hassan", email: "hassan@yahoo.com", age: 35, phone: "01098761234", access: "Admin" },
  { id: 6, name: "Sara", email: "sara@gmail.com", age: 27, phone: "01122334455", access: "User" },
  { id: 7, name: "Mona", email: "mona@hotmail.com", age: 32, phone: "01066778899", access: "Manager" },
  { id: 8, name: "Khaled", email: "khaled@gmail.com", age: 40, phone: "01299887766", access: "Admin" },
  { id: 9, name: "Youssef", email: "youssef@yahoo.com", age: 29, phone: "01511223344", access: "User" }
];

export const columns = [
  { field: "id", headerName: "ID", width: 90, headerAlign: "center", align: "center" },
  { field: "name", headerName: "Name", flex: 1, headerAlign: "center", align: "center" },
  { field: "email", headerName: "Email", flex: 2, headerAlign: "center", align: "center" },
  { field: "age", headerName: "Age", type: "number", width: 100, headerAlign: "center", align: "center" },
  { field: "phone", headerName: "Phone", flex: 1, headerAlign: "center", align: "center" },
  {
    field: "access",
    headerName: "Access Level",
  
    flex: 1,
    headerAlign: "center",
    align: "center",
    renderCell: (params) => {
      let icon = null;
      let bgColor = "";

      switch (params.value) {
        case "Admin":
          icon = <AdminPanelSettingsIcon sx={{ color: "white" }} />;
          bgColor = "#2196f3";
          break;
        case "Manager":
          icon = <SecurityIcon sx={{ color: "white" }} />;
          bgColor = "#9c27b0"; // Orange
          break;
        case "User":
          icon = <PersonIcon sx={{ color: "white" }} />;
          bgColor = "#00897b"; // Green
          break;
        default:
          icon = <PersonIcon sx={{ color: "white" }} />;
          bgColor = "#9e9e9e"; // Grey fallback
      }

      return (
        <Chip
          icon={icon}
          label={params.value}
          sx={{
            backgroundColor: bgColor,
            color: "white",
            fontWeight: "bold",
            fontSize: 14,
            minWidth: 100,          
            justifyContent: "center", 
            "& .MuiChip-icon": { color: "white" }
          }}
        />
      );
    }
  },
];
