import { Box, Button, Container, Typography } from '@mui/material';
import { useNavigate } from 'react-router';

const Hero = () => {
    const navigate = useNavigate();
    
    return (
        <Box
            sx={{
                bgcolor: 'primary.main',
                color: 'white',
                py: 10,
                textAlign: 'center',
            }}
        >
            <Container>
                <Typography variant="h2">Find Your Next Venue</Typography>
                <Typography variant="h6">
                    Browse and book music venues for your next gig.
                </Typography>
                <Button
                    variant="contained"
                    color="secondary"
                    size="large"
                    sx={{ mt: 2 }}
                    onClick={() => navigate('/venues')}
                >
                    Browse Venues
                </Button>
            </Container>
        </Box>
    );
};

export default Hero;
