'use client'
import styles from "./page.module.css";
import { Typography , Button, Container, Paper, Box} from "@mui/material";
import MovieCreationIcon from '@mui/icons-material/MovieCreation';
import {styled} from '@mui/material/styles'

const StyledButton = styled(Button)`
background-color: lightgrey;
color : red ;
padding:12px;
border-radius:50px`

export default function Home() {
  return (
    <Container maxWidth="md">
      <Paper elevation={2}>
        <Box sx={{
          m:{
            xs:2,
            md:10
          },
         p:{
          xs:2,
          md:6
         },
          textAlign:"center"
        }}>
        <Typography variant="h1" align="center" color="textPrimary"
                    sx={{
                      fontSize:{
                      xs:"2rem",
                      md:"4rem",
                    },
                    mb:3
                    }}> 
          Welcome to Harry potter Movie guide!!!
        </Typography>
         <StyledButton href="/movies"  startIcon={<MovieCreationIcon/ >} 
                size="large" variant="outlined" color="secondary"
                sx={{
                  m:4,
                  borderRadius:"50px"
                }}>
            Explore!!!
        </StyledButton>
      
      </Box>
      </Paper>
    </Container>
  );
}
