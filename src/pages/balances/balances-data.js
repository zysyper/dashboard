import { Chip } from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import PersonIcon from "@mui/icons-material/Person";

export const rows = [
  { id: 1, name: "Mohammed", email: "mhmd@gmail.com", phone: "01012345678", cost: "$1200" },
  { id: 2, name: "Nasser", email: "nasser@yahoo.com", phone: "01198765432", cost: "$900" },
  { id: 3, name: "Omar", email: "omar@hotmail.com", phone: "01234567890", cost: "$1500" },
  { id: 4, name: "Ali", email: "ali@gmail.com", phone: "01567893456", cost: "$500" },
  { id: 5, name: "Hassan", email: "hassan@yahoo.com", phone: "01098761234", cost: "$2000" },
  { id: 6, name: "Sara", email: "sara@gmail.com", phone: "01122334455", cost: "$750" },
  { id: 7, name: "Mona", email: "mona@hotmail.com", phone: "01066778899", cost: "$1800" },
  { id: 8, name: "Khaled", email: "khaled@gmail.com", phone: "01299887766", cost: "$2200" },
  { id: 9, name: "Youssef", email: "youssef@yahoo.com", phone: "01511223344", cost: "$400" },
  { id: 10, name: "Laila", email: "laila@gmail.com", phone: "01044332211", cost: "$1350" },
  { id: 11, name: "Aya", email: "aya@yahoo.com", phone: "01022334455", cost: "$980" },
];

export const columns = [
  { field: "id", headerName: "ID", width: 70, headerAlign: "center", align: "center" },
  { field: "name", headerName: "Name", flex: 1, headerAlign: "center", align: "center" },
  { field: "email", headerName: "Email", flex: 1.5, headerAlign: "center", align: "center" },
  { field: "phone", headerName: "Phone", flex: 1, headerAlign: "center", align: "center" },
  { field: "cost", headerName: "Cost", flex: 0.8, headerAlign: "center", align: "center" }
];
