import { Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function NotFound(){
    const navigate = useNavigate()
    return(
        <Stack height={'100%'} direction='column-reverse' spacing={2} justifyContent="space-around" alignItems='center'>
            <Button variant="contained" onClick={() => navigate('/')}>Go to dashboard</Button>
            <img  src="../../public\images\not-found.jpg" style={{width:'min(100%,450px)'}}/> 
        </Stack>
    )
}