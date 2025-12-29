import { useState } from "react";
import Button from "@mui/material/Button";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import { useMediaQuery } from "@mui/material";
import Slide1 from "./Slide1";
import Slide3 from "./Slide3";
import ToggleButtons from "../../components/PropertyToggle";
import Slide2 from "./Slide2";
import Slide4 from "./Slide4";

export default function Dashboard() {
  const isMobile = useMediaQuery("(max-width:600px)");
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [jenis, setjenis] = useState("");
  const [satuan, setsatuan] = useState("");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  // State untuk toggle selection
  const [toggleSelection, setToggleSelection] = useState("5 Years");

  const handleOpenDialog = () => {
    setOpenDialog(true);
    setMessage({ type: "", text: "" });
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedFile(null);
    setjenis("");
    setsatuan("");
    setMessage({ type: "", text: "" });
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (
      (file && file.type === "text/csv") ||
      file.name.toLowerCase().endsWith(".xlsx")
    ) {
      setSelectedFile(file);
      setMessage({ type: "", text: "" });
    } else {
      setMessage({
        type: "error",
        text: "Please select a valid CSV or XLSX file",
      });
      setSelectedFile(null);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile || !jenis || !satuan) {
      setMessage({ type: "error", text: "Please fill all fields" });
      return;
    }

    setUploading(true);
    setMessage({ type: "", text: "" });

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("jenis", jenis);
      formData.append("satuan", satuan);

      const response = await fetch("http://localhost:8080/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: "success", text: "File uploaded successfully!" });
        setTimeout(() => {
          handleCloseDialog();
        }, 2000);
      } else {
        setMessage({ type: "error", text: data.message || "Upload failed" });
      }
    } catch (error) {
      setMessage({ type: "error", text: "An error occurred during upload" });
      console.error("Upload error:", error);
    } finally {
      setUploading(false);
    }
  };

  // Handler untuk toggle button
  const handleToggleChange = (newValue) => {
    setToggleSelection(newValue);
  };

  // Render komponen berdasarkan selection
  const renderContent = () => {
    switch (toggleSelection) {
      case "5 Years":
        return <Slide1 />;
      case "Anual":
        return <Slide2 />;
      case "Country":
        return <Slide3 />;
      case "Perediction":
        return <Slide4 />;
      default:
        return <Slide1 />;
    }
  };

  return (
    <Stack spacing={2} sx={{ p: 3 }}>
      <Stack
        direction={isMobile ? "column" : "row"}
        justifyContent="space-between"
        alignItems={isMobile ? "start" : "center"}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold"></Typography>
          <Typography variant="body2" color="text.secondary"></Typography>
        </Box>
        <Stack direction={isMobile ? "column" : "row"} spacing={2}>
          <Button
            variant="contained"
            startIcon={<FileUploadIcon />}
            onClick={handleOpenDialog}
            sx={{
              textTransform: "capitalize",
            }}
          >
            Upload CSV / XLSX
          </Button>
        </Stack>
      </Stack>

      {/* Upload Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Upload CSV/XLSX File</DialogTitle>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 2 }}>
            {message.text && (
              <Alert severity={message.type}>{message.text}</Alert>
            )}

            <FormControl fullWidth>
              <InputLabel>Jenis</InputLabel>
              <Select
                value={jenis}
                label="Jenis"
                onChange={(e) => setjenis(e.target.value)}
              >
                <MenuItem value="Import">Import</MenuItem>
                <MenuItem value="Export">Export</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>satuan</InputLabel>
              <Select
                value={satuan}
                label="Satuan"
                onChange={(e) => setsatuan(e.target.value)}
              >
                <MenuItem value="KG">KG</MenuItem>
                <MenuItem value="USD">USD</MenuItem>
              </Select>
            </FormControl>

            <Box>
              <Button
                variant="outlined"
                component="label"
                fullWidth
                sx={{ py: 2 }}
              >
                {selectedFile ? selectedFile.name : "Choose CSV/XLSX File"}
                <input
                  type="file"
                  hidden
                  accept=".csv ,text/csv ,.xlsx"
                  onChange={handleFileChange}
                />
              </Button>
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} disabled={uploading}>
            Cancel
          </Button>
          <Button
            onClick={handleUpload}
            variant="contained"
            disabled={uploading || !selectedFile || !jenis || !satuan}
            startIcon={uploading && <CircularProgress size={20} />}
          >
            {uploading ? "Uploading..." : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Toggle Button dan Content */}
      <Box sx={{ mt: 3 }}>
        <ToggleButtons value={toggleSelection} onChange={handleToggleChange} />
        {renderContent()}
      </Box>
    </Stack>
  );
}
