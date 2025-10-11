import { Box, Typography } from "@mui/material";

export default function Header({title,subTitle}){
    return (
        <Box sx={{mb:2}}>
            <Typography  variant="h2" fontWeight='bold' fontSize={35} color="info">{title}</Typography>
            <Typography variant="body1">{subTitle}</Typography>
        </Box>
    )
}