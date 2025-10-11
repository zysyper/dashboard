import * as React from "react";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    Typography,
    Box,
    Stack,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

export default function FAQ() {
    const [expanded, setExpanded] = React.useState(false);

    const handleChange = (panel) => (event, isExpanded) => {
        setExpanded(isExpanded ? panel : false);
    };

    return (
        <Box sx={{ maxWidth: 800, margin: "0 auto", p: 2 }}>
            <Typography variant="h4" gutterBottom align="center">
                Frequently Asked Questions (FAQ)
            </Typography>
            <Typography variant="body1" color="text.secondary" align="center" mb={3}>
                Find answers to the most common questions about using the dashboard.
            </Typography>

            <Stack direction='column' spacing={2}>

                {/* Question 1 */}
                <Accordion
                    defaultExpanded
                    onChange={handleChange("panel1")}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel1-content"
                        id="panel1-header"
                    >
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                            How do I reset my password?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            Go to your <b>Profile</b> page, click on <b>"Change Password"</b>,
                            and follow the instructions. If you forget your password, use the{" "}
                            <b>"Forgot Password"</b> option on the login screen.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                {/* Question 2 */}
                <Accordion
                    expanded={expanded === "panel2"}
                    onChange={handleChange("panel2")}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel2-content"
                        id="panel2-header"
                    >
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                            Can I export reports from the dashboard?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            Yes, you can export reports in <b>CSV</b> or <b>PDF</b> format.
                            Navigate to the <b>Reports</b> section, choose the report you want,
                            and click on <b>"Export"</b>.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                {/* Question 3 */}
                <Accordion
                    expanded={expanded === "panel3"}
                    onChange={handleChange("panel3")}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel3-content"
                        id="panel3-header"
                    >
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                            How do I add a new user to the system?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            Only <b>Admins</b> can add new users. Go to the{" "}
                            <b>Team Management</b> section, click on <b>"Add User"</b>, and fill
                            in the required details like email, role, and permissions.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                {/* Question 4 */}
                <Accordion
                    expanded={expanded === "panel4"}
                    onChange={handleChange("panel4")}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel4-content"
                        id="panel4-header"
                    >
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                            Is my data secure on this dashboard?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            Yes, we use <b>SSL encryption</b>, regular backups, and strict{" "}
                            <b>role-based access control</b> to keep your data safe.
                        </Typography>
                    </AccordionDetails>
                </Accordion>

                {/* Question 5 */}
                <Accordion
                    expanded={expanded === "panel5"}
                    onChange={handleChange("panel5")}
                >
                    <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls="panel5-content"
                        id="panel5-header"
                    >
                        <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                            Who can I contact for technical support?
                        </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>
                            You can reach out to our <b>Support Team</b> via the{" "}
                            <b>Help Center</b> or email us directly at{" "}
                            <a href="mailto:support@dashboard.com">support@dashboard.com</a>.
                        </Typography>
                    </AccordionDetails>
                </Accordion>
            </Stack>

        </Box>
    );
}
