import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import FileDownloadIcon from "@mui/icons-material/FileDownload";
import Paper from "@mui/material/Paper";
import Linechart from "../../components/lineChart";

export default function Row2() {
    const transactions = [
        { id: "TXN12345", user: "John Doe", date: "2025-10-05", cost: "$120.50" },
        { id: "TXN67890", user: "Sarah Smith", date: "2025-10-04", cost: "$85.00" },
        { id: "TXN11223", user: "Ali Hassan", date: "2025-10-03", cost: "$230.10" },
        { id: "TXN44556", user: "Emma Wilson", date: "2025-10-02", cost: "$99.99" },
        { id: "TXN75112", user: "Sami Daved", date: "2025-10-06", cost: "$190.85" },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {xs:"1fr" , md:"2fr 1fr"},
                gap: 2,
                mt: 2,
            }}
        >
            {/* 📈 Revenue Chart */}
            <Box
                sx={{
                    p: 2,
                    bgcolor: "background.paper",
                    borderRadius: 2,
                    boxShadow: 2,
                }}
            >
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack spacing={0.5}>
                        <Typography variant="subtitle2" color="text.secondary">
                            Revenue Generated
                        </Typography>
                        <Typography variant="h5" fontWeight="bold">
                            $59,342.45
                        </Typography>
                    </Stack>

                    <IconButton aria-label="download" color="primary">
                        <FileDownloadIcon />
                    </IconButton>
                </Stack>

                <Box sx={{ height: 380, mt: 2 }}>
                    <Linechart />
                </Box>
            </Box>

            {/* 💰 Transactions List */}
            <Box
                sx={{
                    p: 2,
                    bgcolor: "background.paper",
                    borderRadius: 2,
                    boxShadow: 2,
                    overflowY: "auto",
                    maxHeight: 500,
                }}
            >
                <Typography variant="h6" mb={2} fontWeight="bold">
                    Recent Transactions
                </Typography>

                <Stack spacing={1.5}>
                    {transactions.map((tx) => (
                        <Paper
                            key={tx.id}
                            sx={{
                                p: 1.5,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                bgcolor: "background.default",
                                borderRadius: 2,
                            }}
                        >
                            <Box>
                                <Typography variant="subtitle2" fontWeight="bold">
                                    {tx.id}
                                </Typography>
                                <Typography variant="body2" color="text.secondary">
                                    {tx.user}
                                </Typography>
                            </Box>

                            <Box textAlign="right">
                                <Typography variant="body2" color="text.secondary">
                                    {tx.date}
                                </Typography>
                                <Typography variant="subtitle2" color="success.main" fontWeight="bold">
                                    {tx.cost}
                                </Typography>
                            </Box>
                        </Paper>
                    ))}
                </Stack>
            </Box>
        </Box>
    );
}
