import { Typography , Button, Container, Paper, Box} from "@mui/material";
const BooksPage = () => {
    return(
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
        <Typography variant="h2" align="center" color="textPrimary"
                    sx={{
                      fontSize:{
                      xs:"2rem",
                      md:"4rem"
                    }}}> 
          Working in progress, coming soon !!!
        </Typography>
         
      </Box>
      </Paper>
    </Container>
  )
}
 
export default BooksPage