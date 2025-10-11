import Box from "@mui/material/Box";
import EmailIcon from "@mui/icons-material/Email";
import CallIcon from "@mui/icons-material/Call";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import TrafficIcon from "@mui/icons-material/Traffic";
import Paper from "@mui/material/Paper";
import { Stack } from "@mui/system";
import Typography from "@mui/material/Typography";
import { ResponsivePie } from "@nivo/pie";

export default function Row1() {
    
    const cards = [
        {
            icon: <EmailIcon color="primary" />,
            title: "21,379",
            subTitle: "Emails Sent",
            data: [
                { id: "campaign", label: "Campaign", value: 208 },
                { id: "newsletter", label: "Newsletter", value: 100 },
            ],
            scheme: "category10",
            increase: "+14%",
        },
        {
            icon: <CallIcon color="success" />,
            title: "431,225",
            subTitle: "Sales Obtained",
            data: [
                { id: "online", label: "Online", value: 300 },
                { id: "in-store", label: "In-store", value: 120 },
            ],
            scheme: "paired",
            increase: "+21%",
        },
        {
            icon: <PersonAddIcon color="secondary" />,
            title: "32,441",
            subTitle: "New Clients",
            data: [
                { id: "returning", label: "Returning", value: 150 },
                { id: "new", label: "New", value: 250 },
            ],
            scheme: "set2",
            increase: "+5%",
        },
        {
            icon: <TrafficIcon color="warning" />,
            title: "1,325,134",
            subTitle: "Traffic Received",
            data: [
                { id: "mobile", label: "Mobile", value: 400 },
                { id: "desktop", label: "Desktop", value: 200 },
            ],
            scheme: "set3",
            increase: "+43%",
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: 2,
            }}
        >
            {cards.map((card, index) => (
                <Paper
                    key={index}
                    elevation={3}
                    sx={{
                        padding: 2,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Stack direction="column" spacing={1}>
                        {card.icon}
                        <Typography variant="h5" fontWeight="bold">
                            {card.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {card.subTitle}
                        </Typography>
                    </Stack>

                    <Stack alignItems="center" >
                        <Box sx={{ width: 75, height: 75 }}>
                            <ResponsivePie
                                data={card.data}
                                margin={{ right: 10, left: 10 }}
                                innerRadius={0.7}
                                cornerRadius={20}
                                activeOuterRadiusOffset={2}
                                colors={{ scheme: card.scheme }}
                                enableArcLinkLabels={false}
                                enableArcLabels={false} // نفعّل الكتابة على القطع
                                arcLabelsTextColor={{ from: "color", modifiers: [["darker", 3]] }}
                                arcLabelsRadiusOffset={0.55}
                                theme={{
                                    text: {
                                        fill: "#fff", // يجعل النص أبيض في الـ Dark Mode
                                    },
                                    tooltip: {
                                        container: {
                                            background: "#222", // خلفية tooltip غامقة
                                            color: "#fff", // نص tooltip أبيض
                                            fontSize: 12,
                                        },
                                    },
                                    legends: {
                                        text: {
                                            fill: "#fff", // لو فيه legend نصه أبيض
                                        },
                                    },
                                }}
                            />

                        </Box>
                        <Typography fontWeight="bold" color="primary">
                            {card.increase}
                        </Typography>
                    </Stack>
                </Paper>
            ))}
        </Box>
    );
}
